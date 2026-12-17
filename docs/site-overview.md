# Mô tả website MediaX (mediax.com.vn)

Website giới thiệu công ty MediaX – startup AI tại Việt Nam. Đây là site **tĩnh** (HTML/CSS/JS thuần, Bootstrap, SCSS), host trên GitHub Pages với tên miền `mediax.com.vn` (file `CNAME`).

## 1. Cấu trúc tổng quan

| Thành phần | Mô tả |
|---|---|
| `*.html` (thư mục gốc) | Bản **tiếng Anh** (mặc định), `<html lang="en">` |
| `vi/` | Bản **tiếng Việt** của gần như toàn bộ trang (cùng tên file) |
| `vn/` | 2 bài nghiên cứu tiếng Việt riêng (CoinStation, BERT-LSTM-LSTM) |
| `assets/css`, `assets/scss` | `style.css` được biên dịch từ SCSS (`_home`, `_header`, `_footer`, `_blog`, `_responsive`...) và Bootstrap |
| `assets/js` | `custom.js`, `custom.menu.js` (menu), cùng các thư viện web3/ethers (còn sót từ dự án blockchain cũ) |
| `assets/images` | Logo, ảnh minh họa sản phẩm, ảnh bài nghiên cứu, cờ EN/VN |
| `server.js` | Server Node nhỏ (cổng 5000) để chạy thử local |
| `google951ca...html`, `startupranking...html` | File xác minh sở hữu site (Google, StartupRanking) |
| `index2.html` | Bản trang chủ cũ/phụ (không có khối Doc Copilot và tuyển dụng) |

### Thành phần dùng chung trên mọi trang
- **Header / menu**: logo MediaX; menu "Our Products" (dropdown "Built for the AI Era" gồm *Doc Copilot*, *CS Copilot*), *Our Research*, *Services*, *Careers*, *About Us*, *Contact*; bộ chuyển ngôn ngữ cờ Mỹ / cờ Việt Nam.
- **Footer**: liên kết nhanh (Services, Our Research, Careers, About Us, Contact), mục "Contact info" gồm email, số điện thoại `0966866616`, địa chỉ *Tầng 5, Tòa V1, The Terra An Hưng, Dương Nội, Hà Nội*, và bản quyền "© 2023 - 2026 MediaX".

> Lưu ý: email hiển thị không đồng nhất – trang Careers, Contact dùng `hello@mediax.com.vn`; các trang khác và email nhận CV dùng `david.nguyen@mediax.com.vn`.

## 2. Sơ đồ trang

```
Trang chủ (index)
├── Doc Copilot (sản phẩm)
├── Services
│   ├── Custom AI Agents for Business
│   └── Custom Software Development & AI Integration
├── Our Research
│   ├── Face Recognition for Automated Staff Check-In
│   ├── Enhancing Image Similarity Search (CLIP + ChromaDB)
│   ├── Enhancing Visual Inspection with GLASS
│   ├── Drone Technology with OWL-ViT and SAHI
│   ├── Vietnamese News Summarization (BERT-LSTM-LSTM)
│   └── CoinStation.vn
├── Careers
│   ├── AI-Native Fullstack Developer (Vibe Coding)
│   ├── Machine Learning Explorer (Junior)
│   ├── Junior AI Agent Engineer (n8n, NodeJS, Python)
│   └── Manual Tester QA/QC (Junior)
├── About Us
└── Contact
```

## 3. Mô tả từng trang

### Trang chủ – `index.html`
Tiêu đề: *MediaX – Pioneering Artificial Intelligence for Vietnam*.
- **Hero / banner**: "Meet Doc Copilot" (nút *Explore Doc Copilot*) và thông điệp "Empowering Vietnamese Businesses and Communities with AI Innovation" (nút *Get started*).
- **Khối tuyển dụng**: "Recruitment Announcement" → nút *View jobs*.
- **Pushing the Boundaries of AI Technology**: giới thiệu hướng nghiên cứu AI cho tiếng Việt, kèm 3 bài nghiên cứu mới nhất (Image Similarity 09/01/2026, GLASS 29/04/2025, BERT-LSTM-LSTM 04/03/2024) và nút *Find out more*.
- **About Us**: tầm nhìn trở thành lực lượng dẫn đầu về AI tại Việt Nam.
- **Our Services**: 2 thẻ dịch vụ (Custom AI Agents; Custom Software & AI Integration) + nút *View All Services*.

### Doc Copilot – `doc-copilot.html`
Trang sản phẩm: phần mềm quản lý tài liệu bằng AI, hỏi đáp trực tiếp trong file, "tiết kiệm 90% thời gian tra cứu".
- **Powerful Features**: Direct Q&A (PDF/DOCX), Contextual Retrieval (tìm theo ngữ nghĩa), System Integrations (Google Drive, NAS, SharePoint, Notion), Synthesis & Summaries.
- **Why choose Doc Copilot?**: giảm tìm kiếm thủ công, ra quyết định nhanh, tăng năng suất, minh bạch (trích dẫn nguồn: trang, file).
- CTA *Try it now* / liên hệ để nhận lộ trình triển khai.

### Services – `services.html`
Giới thiệu "AI and Software Services for Business Growth", gồm 2 thẻ *READ MORE* và CTA *Go to Contact Page*.
- **`custom-ai-agent-services.html`** – Custom AI Agents for Business: agent hỗ trợ khách hàng B2B, trợ lý nội bộ (HR, sales, vận hành, tra cứu chính sách), prompting/guardrail/orchestration, tích hợp CRM/ticketing; cách triển khai theo KPI; lợi ích (giảm tải hỗ trợ, nhất quán đa kênh, ra quyết định nhanh).
- **`custom-software-and-ai-integration.html`** – Custom Software & AI Integration: phát triển phần mềm theo nghiệp vụ, nâng cấp hệ thống cũ, tích hợp AI (tự động hóa, dự đoán, gợi ý), lớp phân tích dữ liệu; triển khai theo giai đoạn; lợi ích về hiệu suất, độ tin cậy, quyết định chiến lược.

### Our Research – `our-research.html`
Danh sách bài nghiên cứu theo ngày (mới → cũ), mỗi bài có tóm tắt và nút *READ MORE*; có phân trang (hiện 1 trang):

| Ngày | Bài | Nội dung chính |
|---|---|---|
| 11/03/2026 | `face-recognition-for-automated-staff-check-in` | Check-in nhân viên bằng InsightFace + ByteTrack với camera Tapo: kiến trúc, bộ dữ liệu, kết quả, phân tích lỗi, hướng cải tiến |
| 09/01/2026 | `enhancing-image-similarity-search-...` | Tìm kiếm ảnh tương tự bằng CLIP + ChromaDB; thiết lập thử nghiệm, đánh giá, phân tích lỗi (tác giả Doan Thai) |
| 29/04/2025 | `enhancing-visual-inspection-with-glass-...` | Phát hiện/phân vùng bất thường bằng GLASS; hiệu năng mức ảnh và mức pixel |
| 09/04/2024 | `mediax-research-advances-drone-technology-...` | OWL-ViT + SAHI cho phát hiện vật thể nhỏ từ ảnh drone (nghiên cứu của Nguyễn Thị Thu Thủy) |
| 04/03/2024 | `revolutionizing-vietnamese-news-summarization-...` | Mô hình BLLA (BERT-LSTM-LSTM + Attention) tóm tắt tin tiếng Việt (Nguyễn Đình Tuấn) |
| 04/01/2024 | `coinstation-bridging-ai-and-human-expertise-...` | CoinStation.vn: LLM tổng hợp tin crypto toàn cầu, chuyên gia Việt kiểm duyệt và dịch |

### Careers – `careers.html`
- Banner "Recruitment Announcement", mục **Why choose us** (phúc lợi hấp dẫn, phát triển chuyên môn, công việc có tác động).
- **Featured Jobs** (4 vị trí, đều tại Hà Nội, nút *Apply now*):

| Vị trí | Trang | Lương (triệu VNĐ/tháng) | Yêu cầu chính |
|---|---|---|---|
| AI-Native Fullstack Developer (Vibe Coding) | `ai-native-fullstack-developer-vibe-coding.html` | 5 – 15 | Python, JS/TS, FastAPI, React/Next.js, dùng AI coding agent (Claude Code, Codex, Cursor...); tích hợp LLM/RAG/Agent |
| Machine Learning Explorer (Junior) | `junior-machine-learning-developer-job-opening.html` | 10 – 15 | Python, TensorFlow/PyTorch/Scikit-learn, tiền xử lý dữ liệu, SQL cơ bản |
| Junior AI Agent Engineer (n8n, NodeJS, Python) | `junior-ai-agent-engineer.html` | 8 – 15 | Node.js/Python, REST/Webhook, n8n, RAG cơ bản |
| Manual Tester QA/QC (Junior) | `manual-tester-qa-qc.html` | 7 – 15 | ≥ 6 tháng QA/QC, test case, regression, test AI chat/agent là điểm cộng |

Trang chi tiết mỗi vị trí có: thông tin nhanh (cấp độ, địa điểm, loại hình, lương), mô tả công việc, yêu cầu, điểm cộng, quyền lợi và cách ứng tuyển (gửi CV qua email `david.nguyen@mediax.com.vn`).

### About Us – `about-us.html`
Giới thiệu MediaX là startup AI tại Việt Nam, tầm nhìn tích hợp AI vào sản phẩm/dịch vụ thực tế, mục "Latest Research News" (2 bài mới), "Commitment to Innovation" và thông tin liên hệ.

### Contact – `contact-us.html`
Form liên hệ (Name, Email, Subject, Question) gửi qua **Formspree** (`formspree.io/f/mleyaqej`), bảo vệ bằng **Google reCAPTCHA**; bên cạnh là email và địa chỉ văn phòng.

### Trang kỹ thuật
- `google951ca81f79883045.html`, `startupranking1309139115224010.html`: chỉ chứa chuỗi xác minh site, không hiển thị nội dung.

## 4. Song ngữ
- Bản EN ở thư mục gốc, bản VI ở `vi/` với tên file giống hệt; chuyển ngôn ngữ bằng icon cờ trên menu.
- Thư mục `vn/` chứa thêm hai bài nghiên cứu có slug tiếng Việt (CoinStation, tóm tắt tin tức BERT-LSTM-LSTM).
- Khi sửa nội dung một trang, cần cập nhật cả bản `vi/` tương ứng.

## 5. Chạy thử local
```
node server.js   # mở http://localhost:5000
```
Không có bước build bắt buộc; CSS được biên dịch từ `assets/scss` bằng Prepros (`prepros.config`).
