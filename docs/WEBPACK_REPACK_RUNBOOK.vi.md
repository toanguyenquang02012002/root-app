# Runbook Webpack Host App

## Mục tiêu

Tài liệu này mô tả cấu hình thực tế của `/Users/nguyentoan/Desktop/my-super-app/host-app` sau khi đồng bộ theo app nguồn:

- React Native host app build JavaScript bằng Re.Pack.
- Module Federation remotes được khai báo động từ `MINI_APPS`.
- Dev load mini-app từ `localhost`.
- Production load mini-app từ CloudFront CDN.

## Kiến trúc chính

- Runtime entry: `index.js`
- Webpack config: `webpack.config.mjs`
- Mini-app registry: `src/config/mini-apps.config.tsx`
- Host shell: `src/App.tsx`
- Menu UI: `src/components/MiniAppMenu.tsx`
- Mini-app loader container: `src/components/MiniAppContainer.tsx`
- Type declarations: `src/types/federation-remotes.d.ts`

## Luồng runtime

1. App khởi động từ `index.js`.
2. `ScriptManager.shared.addResolver` đăng ký rule cho từng mini-app.
3. Khi host import `RemoteApp/App`, `ShoppingApp/App`, `CalendarApp/App`, Re.Pack hỏi resolver để lấy URL container/chunk.
4. `MiniAppContainer` chọn loader theo `appId` và tải remote component.
5. Nếu remote lỗi, host hiển thị màn lỗi cục bộ thay vì ném crash do lazy import.

## Cấu hình Webpack

`webpack.config.mjs` hiện có:

- `Repack.getResolveOptions(platform)`
- alias `react-native` và `@babel/runtime`
- output:
  - `build/<platform>/index.bundle`
  - `build/<platform>/[name].chunk.bundle`
- `ModuleFederationPluginV2`
  - host name: `AwesomeHostApp`
  - remotes tạo động từ `MINI_APPS`
  - shared singleton cho `react` và `react-native`

## Cấu hình mini-app

`src/config/mini-apps.config.tsx` là nơi duy nhất khai báo:

- `id`
- `name`
- `title`
- `description`
- `icon`
- `color`
- `port`
- `containerName`
- `exposes`

Production base URL hiện tại:

- `https://d1c71pae2m7f8d.cloudfront.net/mini-apps`

Host kỳ vọng path production:

```text
/mini-apps/<app-id>/latest/<platform>/<Container>.container.js.bundle
```

Ví dụ:

```text
/mini-apps/remote-app/latest/android/RemoteApp.container.js.bundle
```

## Thêm mini-app mới

Sửa đủ 3 file:

1. `src/config/mini-apps.config.tsx`
2. `src/components/MiniAppContainer.tsx`
3. `src/types/federation-remotes.d.ts`

Ví dụ thêm `ProfileApp`:

```js
{
  id: 'profile-app',
  name: 'ProfileApp',
  title: 'Profile',
  description: 'User profile mini app',
  icon: '👤',
  color: '#f77f00',
  port: 9004,
  containerName: 'ProfileApp',
  exposes: ['./App'],
}
```

Thêm loader:

```ts
'profile-app': () => import('ProfileApp/App'),
```

Thêm declaration:

```ts
declare module 'ProfileApp/App' {
  import type {ComponentType} from 'react';
  const App: ComponentType<any>;
  export default App;
}
```

## Sửa mini-app

- Sửa metadata UI: chỉ cần `src/config/mini-apps.config.tsx`
- Sửa `id`, `name`, `containerName`: phải sửa đồng bộ config + loader + declarations
- Sửa CDN: cập nhật `CDN_BASE_URL`
- Sửa version strategy: đổi `MINI_APP_VERSION`

## Xóa mini-app

Xóa đồng bộ ở:

1. `src/config/mini-apps.config.tsx`
2. `src/components/MiniAppContainer.tsx`
3. `src/types/federation-remotes.d.ts`

Sau đó kiểm tra:

```bash
rg "calendar-app|CalendarApp" /Users/nguyentoan/Desktop/my-super-app/host-app
```

## Commands

```bash
cd /Users/nguyentoan/Desktop/my-super-app/host-app
yarn start
yarn ios
yarn android
yarn bundle:ios
yarn bundle:android
```

## Lỗi thường gặp

### Mini app không mở được trong dev

- Remote server chưa chạy đúng port
- `PLATFORM` không khớp
- Sai `containerName`

### Production 404

- Upload sai path
- CloudFront chưa invalidate
- CDN URL sai

### App crash khi remote lỗi

Nguyên nhân phổ biến là `React.lazy(...throw err)` làm lỗi bị coi là fatal. Host app hiện tại đã đổi sang preload component và render fallback error để tránh crash do load fail.
