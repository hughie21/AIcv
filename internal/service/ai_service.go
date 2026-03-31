package service

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
	"text/template"
	"time"

	"aicv/internal/models"
)

type AIService struct {
	client *http.Client
	prompt string
}

func NewAIService(template string) *AIService {
	return &AIService{
		client: &http.Client{
			Timeout: 5 * time.Minute,
		},
		prompt: template,
	}
}

func (s *AIService) Generate(input models.GenerateResumeInput, setting models.AppSettings) (models.ResumeContent, error) {
	prompt, err := s.FormPrompt(input)
	if err != nil {
		return models.ResumeContent{}, err
	}

	const maxRetries = 3
	var lastError error

	// 重试循环：JSON格式错误则重新请求大模型
	for attempt := 1; attempt <= maxRetries; attempt++ {
		payloadMap := map[string]interface{}{
			"model": setting.ModelName,
			"messages": []map[string]string{
				{
					"role":    "system",
					"content": "你是专业的简历生成助手，**必须只返回标准JSON格式数据**，禁止添加任何解释、markdown代码块、文字说明、换行冗余内容",
				},
				{
					"role":    "user",
					"content": prompt,
				},
			},
		}

		payload, err := json.Marshal(payloadMap)
		if err != nil {
			lastError = fmt.Errorf("序列化请求失败: %w", err)
			continue
		}
		req, err := http.NewRequest("POST", setting.BaseUrl, strings.NewReader(string(payload)))
		if err != nil {
			lastError = fmt.Errorf("创建请求失败: %w", err)
			continue
		}
		req.Header.Add("Content-Type", "application/json")
		req.Header.Add("Authorization", fmt.Sprintf("Bearer %s", setting.ApiKey))

		resp, err := s.client.Do(req)
		if err != nil {
			lastError = fmt.Errorf("请求大模型失败: %w", err)
			continue
		}
		var llmResp models.ArkLLMReturn
		if err := json.NewDecoder(resp.Body).Decode(&llmResp); err != nil {
			lastError = fmt.Errorf("解析大模型响应失败: %w", err)
			_ = resp.Body.Close() // 必须关闭响应体，避免内存泄漏
			continue
		}
		_ = resp.Body.Close() // 及时释放资源
		if len(llmResp.Choices) == 0 {
			lastError = fmt.Errorf("大模型未返回任何内容")
			continue
		}
		content := strings.TrimSpace(llmResp.Choices[0].Message.Content)
		content = strings.Trim(content, "`")          // 移除代码块符号
		content = strings.TrimPrefix(content, "json") // 移除多余的json标识
		content = strings.TrimSpace(content)

		var resume models.ResumeContent
		if err := json.Unmarshal([]byte(content), &resume); err != nil {
			lastError = fmt.Errorf("JSON格式错误，自动重试: %w", err)
			continue // 格式错误，进入下一次重试
		}
		return resume, nil
	}

	return models.ResumeContent{}, fmt.Errorf("已重试%d次，仍无法生成正确的JSON简历: %w", maxRetries, lastError)
}

func (s *AIService) FormPrompt(input models.GenerateResumeInput) (string, error) {
	tpl, err := template.New("test").Parse(s.prompt)
	if err != nil {
		return "", err
	}
	var tplStr strings.Builder
	err = tpl.Execute(&tplStr, input)
	if err != nil {
		return "", err
	}
	return tplStr.String(), nil
}

func defaultTone(tone string) string {
	if strings.TrimSpace(tone) == "" {
		return "推荐风格：专业、简洁、结果导向"
	}
	return "目标语气：" + tone
}
