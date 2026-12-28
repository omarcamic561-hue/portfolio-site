# portfolio-site

宋豪作品集静态站（单仓公开版）。零依赖 HTML/CSS/JS，Cloudflare Pages 部署，生产分支 main。

## 结构
- index.html 首页（定位句+四分类筛选+案例卡）
- cases/ 四个深度案例详情页
- about.html / resume.html（HTML 简版，完整简历邮件索取，不公开简历 PDF）
- assets/ style.css、app.js、img/*.webp、portfolio-14p.pdf（14页精简投递版）

## 规范
- 只放可公开内容：不提交手机号、身份证/学号、住址、证件照原图、未脱敏客户素材、未公开视频、密码令牌。
- 求职邮箱 songhao.2004@foxmail.com 可公开。
- 图片 WebP，视频外链 B站/新片场，不把大 MP4 进仓。
- 本地预览：python3 -m http.server 8765
- 推送与部署须经本人审批。
