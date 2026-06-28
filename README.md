# Demo GraphQL với .NET 10 + Angular

Demo full-stack thể hiện 3 phần cốt lõi của GraphQL: query, mutation và subscription realtime.

## Kiến trúc

```text
Angular 22 + Apollo Angular
        ↓ HTTP / WebSocket
.NET 10 ASP.NET Core + Hot Chocolate
        ↓ EF Core
PostgreSQL Docker
```

## Tính năng

- Xem danh sách xe bằng query `GetVehicles`
- Xem chi tiết xe bằng query `GetVehicle`
- Tạo xe mới bằng mutation `CreateVehicle`
- Cập nhật trạng thái xe bằng mutation `UpdateVehicleStatus`
- Xóa xe bằng mutation `DeleteVehicle`
- Nhận realtime event `vehicleStatusChanged` qua WebSocket subscription
- Sinh Angular Apollo services bằng GraphQL Code Generator

## Quick Start Local Dev

### 1. Chạy PostgreSQL

```bash
docker compose up -d postgres
```

### 2. Chạy backend

```bash
cd backend/DemoGraphql.Api
dotnet restore
dotnet run
```

Backend chạy tại:

```text
http://localhost:5000/graphql
```

Hot Chocolate tự chạy migration và seed data khi app start.

### 3. Chạy frontend

```bash
cd frontend
npm install
npm start
```

Frontend chạy tại:

```text
http://localhost:4200/vehicles
```

## Generate GraphQL Types

Backend phải đang chạy trước khi generate:

```bash
cd frontend
npm run codegen
```

File được sinh:

```text
src/app/core/graphql/generated.ts
```

## Test GraphQL bằng Nitro

Mở:

```text
http://localhost:5000/graphql
```

Query danh sách:

```graphql
query GetVehicles {
  vehicles {
    id
    plateNo
    driverName
    deviceImei
    status
  }
}
```

Mutation cập nhật trạng thái:

```graphql
mutation UpdateVehicleStatus($input: UpdateVehicleStatusInput!) {
  updateVehicleStatus(input: $input) {
    id
    plateNo
    status
    updatedAt
  }
}
```

Variables:

```json
{
  "input": {
    "vehicleId": "paste-vehicle-id-here",
    "status": "Online"
  }
}
```

Subscription:

```graphql
subscription OnVehicleStatusChanged {
  vehicleStatusChanged {
    id
    plateNo
    status
    updatedAt
  }
}
```

## Demo Flow Realtime

1. Mở `http://localhost:4200/vehicles` ở 2 tab.
2. Ở tab 1, đổi trạng thái một xe.
3. Tab 2 tự cập nhật trạng thái qua subscription mà không reload.

## Full Docker

```bash
docker compose up --build
```

Services:

| Service | URL |
|---|---|
| Frontend | `http://localhost:4200` |
| GraphQL API | `http://localhost:5000/graphql` |
| PostgreSQL | `localhost:5432` |

## Troubleshooting

| Vấn đề | Cách xử lý |
|---|---|
| Frontend không gọi được API | Kiểm tra backend chạy ở `http://localhost:5000/graphql` |
| Subscription không realtime | Kiểm tra backend có WebSocket và frontend dùng `ws://localhost:5000/graphql` |
| `npm` lỗi cache trên Windows | Chạy `npm install --cache D:\graphql\.npm-cache` |
| `dotnet ef` không tồn tại | Chạy `dotnet tool restore` từ root repo |
| PostgreSQL port conflict | Đổi port trong `docker-compose.yml` hoặc tắt service đang dùng `5432` |
