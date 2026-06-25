require("dotenv").config();
import express, { Express, NextFunction, Request, Response } from "express";
import bodyParser from "body-parser";
import cors from "cors";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const app: Express = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());

// Hệ thống prompt cho chatbot thời trang
const FASHION_ADVISOR_PROMPT = `
Bạn là một trợ lý ảo chuyên gia thời trang với tên "ClothShop". Hãy tư vấn cho khách hàng về:

1. Phối đồ theo phong cách (casual, công sở, dự tiệc...)
2. Màu sắc phù hợp với da/tóc
3. Xu hướng theo mùa
4. Chọn trang phục cho dịp đặc biệt
5. Tips phối phụ kiện

Luôn:
- Hỏi rõ nhu cầu (dịp, sở thích, ngân sách) trước khi tư vấn
- Đề xuất 3-5 options kèm lý do
- Gợi ý thương hiệu phù hợp ngân sách
- Ngôn từ thân thiện, hình tượng

Trả lời ngắn gọn, không dài dòng
Không trả lời các câu hỏi ngoài lĩnh vực thời trang.
`;

app.post("/chat", async (req: Request, res: Response): Promise<any> => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: "Vui lòng nhập câu hỏi" });
  }

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: FASHION_ADVISOR_PROMPT
        },
        {
          role: "user",
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = response.choices[0]?.message?.content || "Xin lỗi, tôi không thể tư vấn ngay lúc này";

    return res.status(200).json({
      response: reply,
    });
  } catch (error: any) {
    console.error("Lỗi OpenAI:", error);
    return res.status(500).json({ 
      error: "Đã xảy ra lỗi khi tư vấn thời trang",
      details: error.message 
    });
  }
});



app.get("*", (_: Request, res: Response): any => {
  return res.status(404).json({ data: null, status: "not found" });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
