export default function AdminPanel({
    queueStatus,
    user,
    logs,
    handleLogin,
    handleLogout,
    handleNext,
    handleSkip,
    handleCallSkipped,
    handleReset,
    canCallNext,
    canSkip,
    canCallSkipped,
    nextHint,
    skipHint,
    callSkippedHint,
    noticeInput,
    handleNoticeInputChange,
    handleSaveNotice,
    canSaveNotice,
    noticeHint,
}) {
    const skippedNumbers = queueStatus.skippedNumber

    return (
        <section className="panel panel--admin">
            <h2 className="panel-title">診所管理端</h2>
            <div className="panel-surface admin-surface">
                <div className="admin-stats-grid">
                    <div className="admin-stat admin-stat--current">
                        <span className="admin-stat-label">目前叫號</span>
                        <strong>{queueStatus.currentNumber}</strong>
                    </div>
                    <div className="admin-stat admin-stat--last">
                        <span className="admin-stat-label">最後叫號</span>
                        <strong>{queueStatus.lastNormalNumber}</strong>
                    </div>
                    <div className="admin-stat admin-stat--wide admin-stat--skipped">
                        <span className="admin-stat-label">目前過號</span>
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

                <div className="admin-auth-bar">
                    <div className="admin-auth-copy">
                        <p className="admin-auth-status">登入狀態：{user ? '已登入' : '未登入'}</p>
                        <p className="admin-auth-user">登入者：{user ? user.displayName || user.email : '-'}</p>
                    </div>

                    <div className="admin-auth-actions">
                        {user ? (
                            <button className="reference-btn reference-btn--dark" onClick={handleLogout}>登出</button>
                        ) : (
                            <button className="reference-btn reference-btn--neutral" onClick={handleLogin}>登入</button>
                        )}
                        <button className="reference-btn reference-btn--danger" onClick={handleReset}>重設</button>
                    </div>
                </div>

                <div className="admin-actions reference-actions-grid">
                    <div className="action-group">
                        <button className="reference-btn reference-btn--next" onClick={handleNext} disabled={!canCallNext}>下一號</button>
                        {nextHint && <p className="action-hint">{nextHint}</p>}
                    </div>
                    <div className="action-group">
                        <button className="reference-btn reference-btn--skip" onClick={handleSkip} disabled={!canSkip}>儲存過號</button>
                        {skipHint && <p className="action-hint">{skipHint}</p>}
                    </div>
                    <div className="action-group">
                        <button className="reference-btn reference-btn--call" onClick={handleCallSkipped} disabled={!canCallSkipped}>叫過號</button>
                        {callSkippedHint && <p className="action-hint">{callSkippedHint}</p>}
                    </div>
                </div>

                <div className="notice-editor">
                    <h3 className="notice-editor-title">現場公告</h3>

                    <textarea
                        className="notice-input"
                        rows="3"
                        value={noticeInput}
                        onChange={(e) => handleNoticeInputChange(e.target.value)}
                        placeholder="輸入現場公告，例如：請佩戴口罩、暫停叫號 10 分鐘"
                    />

                    <div className="notice-meta">
                        <span>{noticeInput.length}/120</span>
                        <button className="reference-btn reference-btn--neutral" onClick={handleSaveNotice} disabled={!canSaveNotice}>
                            儲存公告
                        </button>
                    </div>

                    {noticeHint && <p className="action-hint">{noticeHint}</p>}
                </div>

                <div className="logs-panel">
                    <h3 className="logs-panel-title">操作紀錄</h3>
                    {user ? (
                        <ul className="logs-list">
                            {logs.map((log) => (
                                <li key={log.id}>
                                    {log.actionType}：{log.afterNumber} → {log.beforeNumber}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="logs-empty">-</p>
                    )}
                </div>
            </div>
        </section>
    )
}
