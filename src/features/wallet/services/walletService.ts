import axiosClient from "../../../config/axiosClient"; // Bạn nhớ kiểm tra lại đường dẫn import axiosClient cho đúng nhé

export const walletService = {
  /**
   * Gọi API Backend để lấy số dư (balance) và lịch sử ví của User hiện tại
   */
  getWalletDetails: async () => {
    // axiosClient đã tự đính kèm Authorization Header và tự động đổi token khi hết hạn ngầm rồi!
    const response = await axiosClient.get("/wallet/me");
    return response;
  },
};
