# Prompt Mẫu Cho Host App

## Prompt gốc

```text
Bạn đang làm việc trong repo /Users/nguyentoan/Desktop/my-super-app/host-app.

Mục tiêu:
- Chỉnh sửa host app React Native dùng Re.Pack + Module Federation.
- Giữ nguyên iOS/Android native project hiện có.
- Chỉ sửa phần runtime/config/UI liên quan tới host shell và mini-app loading.

Bắt buộc đọc trước:
- package.json
- webpack.config.mjs
- index.js
- src/App.tsx
- src/config/mini-apps.config.tsx
- src/components/MiniAppMenu.tsx
- src/components/MiniAppContainer.tsx
- src/types/federation-remotes.d.ts

Yêu cầu:
1. Không đổi kiến trúc native.
2. Nếu thêm/sửa/xóa mini-app, cập nhật đồng bộ config + loader + declarations.
3. Nếu thay đổi CDN/runtime resolver, giải thích rõ path production mà host đang kỳ vọng.
4. Sau khi sửa, chạy ít nhất 1 lệnh verify phù hợp.
5. Trả về:
   - Đã sửa gì
   - File nào thay đổi
   - Lệnh verify
   - Rủi ro còn lại
```

## Prompt thêm mini-app

```text
Làm trong /Users/nguyentoan/Desktop/my-super-app/host-app.

Hãy thêm mini-app mới vào host app với thông tin:
- id: <new_id>
- name: <new_name>
- title: <new_title>
- description: <new_description>
- icon: <new_icon>
- color: <new_color>
- port: <new_port>
- containerName: <new_container_name>
- expose: ./App

Yêu cầu:
1. Sửa src/config/mini-apps.config.tsx
2. Sửa src/components/MiniAppContainer.tsx
3. Sửa src/types/federation-remotes.d.ts
4. Không làm crash app nếu remote load fail
5. Đưa checklist dev + prod verify
```

## Prompt sửa CDN production

```text
Làm trong /Users/nguyentoan/Desktop/my-super-app/host-app.

Hãy cập nhật host app để production load mini-app từ CDN mới.

Thông tin:
- new CDN base url: <cdn_url>
- version strategy: <latest_or_specific_version>

Yêu cầu:
1. Sửa src/config/mini-apps.config.tsx
2. Kiểm tra index.js để chắc path production là:
   /mini-apps/<app-id>/<version>/<platform>/<container-or-chunk>
3. Nêu rõ URL mẫu cần test sau khi deploy
4. Không ảnh hưởng luồng localhost ở dev
```

## Prompt clone host architecture từ app nguồn

```text
Hãy đồng bộ host app /Users/nguyentoan/Desktop/my-super-app/host-app theo app nguồn /Users/nguyentoan/Desktop/AwesomeProject.

Phạm vi đồng bộ:
- package.json scripts
- webpack.config.mjs
- index.js runtime resolver
- App.tsx
- src/components/MiniAppMenu.tsx
- src/components/MiniAppContainer.tsx
- src/config/mini-apps.config.tsx
- src/types/federation-remotes.d.ts
- docs host-app

Yêu cầu:
1. Giữ nguyên project native name và file iOS/Android đặc thù của host-app.
2. Chỉ mang sang config, kiến trúc shell, runtime resolver và logic load mini-app.
3. Nếu code nguồn có thể gây crash khi remote load fail, hãy harden lại để host chỉ hiện error screen.
4. Sau khi sửa, chạy type-check hoặc verify phù hợp.
```
