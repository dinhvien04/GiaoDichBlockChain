# DApp Token Crowdsale

Một dự án ICO (Initial Coin Offering) hoàn chỉnh được xây dựng trên Ethereum blockchain, bao gồm smart contracts và giao diện web để bán token.

## 📋 Mô tả dự án

Dự án này bao gồm:
- **DappToken**: Token ERC-20 tùy chỉnh
- **DappTokenSale**: Smart contract quản lý việc bán token 
- **Web Interface**: Giao diện web để người dùng mua token

## 🏗️ Kiến trúc

### Smart Contracts

#### DappToken.sol
- **Tên**: Dapp Token (DAPP)
- **Decimals**: 18
- **Chức năng**: Token ERC-20 chuẩn với các function:
  - `transfer()`: Chuyển token
  - `approve()`: Phê duyệt allowance
  - `transferFrom()`: Chuyển token từ địa chỉ đã được phê duyệt

#### DappTokenSale.sol
- **Chức năng chính**: Quản lý việc bán token
- **Tính năng**:
  - Mua token bằng ETH với giá cố định
  - Admin có thể kết thúc sale và rút tiền
  - Theo dõi số lượng token đã bán

### Giao diện Web
- **Framework**: Bootstrap 3
- **Kết nối**: Web3.js và Truffle Contract
- **Tính năng**: Mua token trực tiếp từ MetaMask

## 🛠️ Công nghệ sử dụng

- **Solidity**: ^0.8.21
- **Truffle Framework**: Smart contract development
- **Web3.js**: Kết nối blockchain
- **Bootstrap**: UI framework
- **Lite-server**: Development server

## 📦 Cài đặt

### Yêu cầu hệ thống
- Node.js và npm
- Truffle Framework
- Ganache (để test local)
- MetaMask browser extension

### Các bước cài đặt

1. **Clone dự án**:
   ```bash
   cd "D:\New folder\co"
   npm install
   ```

2. **Khởi động Ganache**:
   - Mở Ganache và tạo workspace mới
   - Cổng mặc định: 7545

3. **Deploy contracts**:
   ```bash
   truffle migrate --reset
   ```

4. **Chạy development server**:
   ```bash
   npm run dev
   ```

5. **Truy cập ứng dụng**:
   - Mở browser và vào `http://localhost:3000`
   - Kết nối MetaMask với Ganache network

## 🔧 Cấu hình

### Thông số mặc định
- **Initial Supply**: 1,000,000 DAPP tokens
- **Tokens for Sale**: 750,000 DAPP tokens  
- **Token Price**: 0.001 ETH per token
- **Solidity Version**: 0.8.21

### Network Configuration
File `truffle-config.js` đã được cấu hình sẵn cho:
- Local development (Ganache)
- Testnet deployment (có thể uncomment)
- Mainnet deployment (có thể cấu hình)

## 🚀 Sử dụng

### Cho người dùng:
1. Kết nối MetaMask với mạng phù hợp
2. Nhập số lượng token muốn mua
3. Click "Buy" và xác nhận transaction
4. Token sẽ được chuyển vào ví MetaMask

### Cho admin:
- Sử dụng function `endSale()` để kết thúc ICO
- Thu hồi token còn lại và ETH đã bán

## 🧪 Testing

Chạy test suite:
```bash
truffle test
```

Test case bao gồm:
- Mua token với giá cố định
- Verify event emission
- Kiểm tra balance sau mua

## 📁 Cấu trúc thư mục

```
co/
├── contracts/           # Smart contracts
│   ├── DappToken.sol
│   └── DappTokenSale.sol
├── migrations/          # Deployment scripts
│   └── 2_deploy_contracts.js
├── test/               # Test files
│   └── DappToken.js
├── src/                # Frontend
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── build/              # Compiled contracts
├── truffle-config.js   # Truffle configuration
├── package.json        # Dependencies
└── bs-config.json      # Browser-sync config
```

## 🔒 Bảo mật

### Đã implement:
- ✅ Input validation (số lượng, địa chỉ)
- ✅ Access control cho admin functions
- ✅ Safe math operations (unchecked blocks)
- ✅ Event logging cho tracking

### Lưu ý bảo mật:
- Kiểm tra kỹ địa chỉ contract trước khi deploy mainnet
- Test thoroughly trên testnet trước
- Consider audit cho production

## 📄 License

MIT License - Có thể sử dụng tự do cho mục đích học tập và phát triển.

## 🤝 Đóng góp

1. Fork dự án
2. Tạo feature branch
3. Commit changes
4. Push to branch  
5. Tạo Pull Request

## 📞 Liên hệ

Nếu có câu hỏi hoặc cần hỗ trợ, vui lòng tạo issue trong repository.

---

**Lưu ý**: Đây là dự án demo/học tập. Không sử dụng trực tiếp trong production mà không có audit bảo mật đầy đủ.
