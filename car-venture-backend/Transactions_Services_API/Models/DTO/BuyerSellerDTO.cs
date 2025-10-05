namespace Transactions_Services_API.Models.DTO
{
    public class BuyerSellerDTO
    {
        public int BuyerId { get; set; }
        public int BuyerTransactionId { get; set; }
        public int SellerId { get; set; }
        public int SellerTransactionId { get; set; }
    }
}
