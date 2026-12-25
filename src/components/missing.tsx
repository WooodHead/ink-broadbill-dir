export function MissingPage() { return <MissingRoute locale="en" />; }
export function MissingRoute(props: { locale: string }) {
  const zh = props.locale === "zh" || props.locale === "zh-tw";
  return (
    <main className="ib-main" style={{ paddingTop: 48 }}>
      <div className="ib-panel" style={{ maxWidth: 480, margin: "0 auto", textAlign: "center" }}>
        <h1 style={{ fontSize: 24, marginBottom: 10 }}>{zh ? "未找到该页面（404）" : "Page not found (404)"}</h1>
        <p style={{ color: "var(--ib-ink-muted)", marginBottom: 18 }}>{zh ? "该路径在 InkBroadbill 目录中不存在。" : "The page you requested does not exist on InkBroadbill."}</p>
        <a className="ib-btn ib-btn-cyan" href={zh ? "/zh" : "/"}>{zh ? "返回目录" : "Back to directory"}</a>
      </div>
    </main>
  );
}
