export default function PatientPanel({
    queueStatus,
    myNumber,
    setMyNumber,
    message,
    statusType
}) {
    const skippedNumbers = queueStatus.skippedNumber

    return (
        <section className="panel panel--patient">
            <h2 className="panel-title">病人端</h2>
            <div className="panel-surface patient-surface">
                <div className="patient-current-card">
                    <p className="patient-card-label">目前叫到號碼</p>
                    <div className="patient-current-value">{queueStatus.currentNumber}</div>
                </div>

                <div className="patient-info-grid">
                    <div className="patient-info-card">
                        <span className="patient-info-label">最後正常號碼</span>
                        <strong className="patient-info-value">{queueStatus.lastNormalNumber}</strong>
                    </div>

                    <div className="patient-info-card patient-info-card--wide">
                        <span className="patient-info-label">過號名單</span>
                        <div className="pill-list">
                            {skippedNumbers.length === 0 ? (
                                <span className="pill pill--empty">沒有過號</span>
                            ) : (
                                skippedNumbers.map((number) => (
                                    <span className="pill" key={number}>{number}</span>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                <div className="patient-input-card">
                    <label className="patient-input-label" htmlFor="patient-number-input">
                        請輸入你的號碼
                    </label>
                    <input
                        id="patient-number-input"
                        className="number-input patient-input-field"
                        type="number"
                        placeholder="例如：15"
                        value={myNumber}
                        onChange={e => setMyNumber(e.target.value)}
                    />
                </div>

                <div className={`status-card patient-status-card status-${statusType}`}>
                    <p className="status-label">你的號碼：{myNumber || '-'}</p>
                    <p className="status-message">目前狀態：{message}</p>
                </div>

                {queueStatus.notice && (
                    <div className="notice-card">
                        <p className="notice-title">現場公告</p>
                        <p className="notice-text">{queueStatus.notice}</p>
                    </div>
                )}
            </div>
        </section>
    )
}
