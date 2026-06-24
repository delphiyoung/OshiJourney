import './App.css'

function App() {
  return (
    <div className="app">
      <h1>OshiJourney</h1>

      <div className="countdown-card">
        <p>距離 PERFUME 2026 TOUR</p>
        <h2>還有 50 天</h2>
      </div>

      <div className="section">
        <h3>Today</h3>
        <ul>
          <li>💅 預約做指甲</li>
          <li>🎫 第二輪抽票</li>
          <li>🎁 準備小卡禮物</li>
        </ul>
      </div>

      <div className="section">
        <h3>Tomorrow</h3>
        <ul>
          <li>📢 第一輪結果公布</li>
          <li>🏪 便利商店取票</li>
          <li>💰 開始存錢</li>
        </ul>
      </div>
    </div>
  )
}

export default App
