// components/AccountCard.jsx
import StatusBadge from "./StatusBadge";
import { maskAccountNo, formatWonMasked } from "../utils/format";

// 1. status 를 Props 목록에 추가
function AccountCard({ accountNo, accountType, balance, status, showFullNo, hideAmount, onDeposit }) {
  
  // 2. 입금 버튼 클릭 시 상태 검사 핸들러 작성
  const handleDepositClick = () => {
    if (status !== "정상") {
      alert(`[${status}] 상태의 계좌에는 입금할 수 없습니다.`);
      return; // 정상 계좌가 아니면 여기서 실행 중단 (onDeposit 실행 안 됨)
    }
    onDeposit(); // 정상 계좌일 때만 실제 입금 함수 실행
  };

  return (
    <div className="card">
      <div className="row">
        <span className="muted">{accountType}</span>
        <StatusBadge />
      </div>
      <p className="muted">{showFullNo ? accountNo : maskAccountNo(accountNo)}</p>
      <strong className="balance">{ formatWonMasked(balance, hideAmount) }</strong>

      {/* 3. onClick에 바로 onDeposit 대신 handleDepositClick 연결 */}
      <button className="btn" onClick={handleDepositClick}>1만원 입금</button>
    </div>
  );
}

export default AccountCard;