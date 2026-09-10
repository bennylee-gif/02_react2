// 필요한 부품들을 불러옵니다.
import './App.css'
import Clock from './components/Clock.jsx'
import Panel from './components/Panel.jsx'
import AccountCard  from './components/AccountCard.jsx'
import Header from './components/Header'
import { useState } from 'react'
import { transactions as initialTransactions } from './data/mockData'
import { formatWonMasked } from './utils/format.js'
import ExchangeRate from './components/ExchangeRate.jsx'
import TransactionList from './components/TransactionList.jsx'
import { UserProvider } from './contexts/UserContext.jsx'
import TransferForm from './components/TransferForm.jsx'

function App() {
  const initialAccounts = [
    {
      accountId: 'a',
      accountNo: "1002-345-678901",
      accountType: "입출금",
      balance: 1523000,
      status: "지급정지",
      ownerName: "김연지",
    },
    {
      accountId: 'b', 
      accountNo: "1002-345-112233",
      accountType: "적금",
      balance: 1200000,
      status: "정상",
      ownerName: "김연지",
    },
    {
      accountId: 'c',
      accountNo: "1002-345-998877",
      accountType: "적금",
      balance: 397000,
      status: "휴면",
      ownerName: "김연지",
    },
  ]

  const [showFullNo, setShowFullNo] = useState(false);
  
  // [수정] showAmount -> hideAmount 로 변수명 선언 변경
  const [hideAmount, setHideAmount] = useState(false);
  
  const [accounts, setAccounts] = useState(initialAccounts);
  const [transactions, setTransactions] = useState(initialTransactions);

  // 1. 1만원 입금 처리 함수
  function handleDeposit(accountId) {
    const target = accounts.find((a) => a.accountId === accountId)
    const nextBalance = target.balance + 10000

    setAccounts(
      accounts.map((a) => 
        a.accountId === accountId ? {...a, balance: nextBalance} : a
      )
    )

    setTransactions((prev) => [
      {
        txId: Date.now(),
        accountId: accountId,
        txType: "입금",
        amount: 10000,
        balanceAfter: nextBalance,
        category: "입금",
        memo: "1만원 입금",
        counterparty: "입금 버튼",
        txDatetime: new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Seoul' }),
      },
      ...prev,
    ])
  }

  // 2. 이체 폼 전송 처리 함수
  function handleTransfer({ toAccount, amount, memo }) {
    const from = accounts[0]
    const nextBalance = from.balance - amount

    setAccounts((prev) =>
      prev.map((a) =>
        a.accountId === from.accountId ? { ...a, balance: nextBalance } : a
      )
    )

    setTransactions((prev) => [
      {
        txId: Date.now(),
        accountId: from.accountId,
        txType: "출금",
        amount: amount,
        balanceAfter: nextBalance,
        category: "이체",
        memo: memo || "이체",
        counterparty: toAccount,
        txDatetime: new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Seoul' }),
      },
      ...prev,
    ])
  }

  const totalBalance = accounts[0].balance + accounts[1].balance + accounts[2].balance

  return (
    <> 
      <UserProvider user={{ name: "이지영", grade: "우수" }}>    
        <Header />

        <div className="toolbar">
          <button className="btn btn-ghost" onClick={() => setShowFullNo(!showFullNo)}>
            {showFullNo ? "계좌번호 숨기기" : "계좌번호 보기"}
          </button>

          {/* [수정] hideAmount 변수 및 올바른 라벨(hideAmount ? "금액 보기" : "금액 숨기기") 연동 */}
          <button className="btn btn-ghost" onClick={() => setHideAmount(!hideAmount)}>
            {hideAmount ? "금액 보기" : "금액 숨기기"}
          </button>
        </div>
        
        <Clock />

        <Panel title="이체">
          <TransferForm fromAccount={accounts[0]} onTransfer={handleTransfer} />
        </Panel>
          
        <div className="total">
          <p className="muted">총 자산</p>
          <p className="balance">{ formatWonMasked(totalBalance, hideAmount) }</p>
        </div>

        <Panel title={'내 계좌'}>
          {accounts.map((account) => (
            <UserProvider
              key={account.accountId}
              user={{
                name: "김연지",
                grade: "우수",
                status: account.status,
              }}
            >
              {/* [수정] Props 이름을 hideAmount로 변경 */}
              <AccountCard 
                key={account.accountId} 
                showFullNo={showFullNo}
                hideAmount={hideAmount}
                status={account.status}
                onDeposit={() => handleDeposit(account.accountId)} 
                accountNo={account.accountNo}
                accountType={account.accountType} 
                balance={account.balance}
              />
            </UserProvider>
          ))}
        </Panel>

        <Panel title="최근 거래">
          {/* [수정] Props 이름을 hideAmount로 변경 */}
          <TransactionList transactions={transactions} hideAmount={hideAmount} />
        </Panel>

        <Panel title="오늘의 환율"> 
          <ExchangeRate />
        </Panel>
      </UserProvider>
    </>
  );
}

export default App