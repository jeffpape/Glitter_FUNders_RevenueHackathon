'use client'

import { useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Download,
  FileText,
  HeartHandshake,
  Inbox,
  LockKeyhole,
  Mail,
  MessageSquareText,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-react'

type Tab = 'Home' | 'Donors' | 'Outbox'
type RecordItem = { id: string; name: string; quote: string; status: 'ready' | 'needs' | 'locked'; date: string; owner: string; detail: string; source: string }

const initialRecords: RecordItem[] = [
  { id: 'juniper', name: 'Juniper Co-op', quote: '“asked for a one-page sponsorship overview by Friday.”', status: 'ready', date: 'Dec 16', owner: 'Maya Chen', detail: 'Follow up Dec 22', source: 'Email · Dec 12, 2026' },
  { id: 'blue-lantern', name: 'Blue Lantern', quote: '“asked if $500 buys exclusive naming rights.”', status: 'needs', date: 'Dec 14', owner: 'Maya Chen', detail: 'Needs a decision on sponsorship language', source: 'Email · Dec 13, 2026' },
  { id: 'cedar', name: 'Cedar Studio', quote: '“asked us to stop contacting them.”', status: 'locked', date: 'Dec 11', owner: '—', detail: 'Opted out of all outreach', source: 'Email · Dec 11, 2026' },
]

const iconFor = (name: string, size = 16) => {
  const props = { size, strokeWidth: 1.8, 'aria-hidden': true as const }
  if (name === 'ready') return <CheckCircle2 {...props} />
  if (name === 'needs') return <AlertCircle {...props} />
  return <LockKeyhole {...props} />
}

export function RelationshipDashboard() {
  const [tab, setTab] = useState<Tab>('Home')
  const [records, setRecords] = useState(initialRecords)
  const [selected, setSelected] = useState<RecordItem | null>(null)
  const [draft, setDraft] = useState('Hi Juniper team,\n\nThanks for reaching out. I’d be glad to share a one-page overview of our sponsorship opportunities by Friday. Is there anything in particular you’d like us to highlight?\n\nWarmly,\nMaya')
  const [editing, setEditing] = useState(false)
  const [approveOpen, setApproveOpen] = useState(false)
  const [approved, setApproved] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)
  const [appeals, setAppeals] = useState(false)
  const [updates, setUpdates] = useState(true)
  const [emptyNeeds, setEmptyNeeds] = useState(false)
  const [overdueDemo, setOverdueDemo] = useState(false)
  const [search, setSearch] = useState('')

  const ready = records.filter((record) => record.status === 'ready' && !approved)
  const needs = records.filter((record) => record.status === 'needs')
  const locked = records.filter((record) => record.status === 'locked')
  const filteredOutbox = useMemo(() => (approved ? [{ name: 'Juniper Co-op', date: 'Dec 14, 2026', content: draft }] : []).filter((item) => item.name.toLowerCase().includes(search.toLowerCase())), [approved, draft, search])

  function markDecided(id: string) {
    setRecords((current) => current.filter((record) => record.id !== id))
    setEmptyNeeds(true)
  }

  function confirmApprove() {
    setApproved(true)
    setToastVisible(true)
    setApproveOpen(false)
  }

  function exportMessages() {
    const csv = ['Recipient,Approved date,Message', ...filteredOutbox.map((item) => `"${item.name}","${item.date}","${item.content.replaceAll('"', '""')}"`)].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'approved-messages.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="Kindred home" onClick={(event) => { event.preventDefault(); setTab('Home') }}>
          <span className="brand-mark"><HeartHandshake size={21} strokeWidth={1.8} /></span>
          <span className="brand-name">kindred<span>.</span><small>COMMUNITY PARTNERS</small></span>
        </a>
        <div className="workspace-label">YOUR WORKSPACE</div>
        <nav aria-label="Main navigation" className="side-nav">
          {([{ label: 'Home', icon: <Inbox size={18} /> }, { label: 'Donors', icon: <UsersRound size={18} /> }, { label: 'Outbox', icon: <Mail size={18} /> }] as const).map((item) => (
            <button key={item.label} className={`nav-item ${tab === item.label ? 'active' : ''}`} onClick={() => setTab(item.label)} aria-current={tab === item.label ? 'page' : undefined}>
              {item.icon}<span>{item.label}</span>{item.label === 'Home' && needs.length > 0 && <span className="nav-count">{needs.length}</span>}
            </button>
          ))}
        </nav>
        <div className="side-spacer" />
        <div className="sidebar-help"><span className="help-icon"><CircleHelp size={16} /></span><div><strong>Need a hand?</strong><span>Visit our help center</span></div><ArrowUpRight size={14} /></div>
        <button className="profile-button"><span className="avatar">MC</span><span className="profile-copy"><strong>Maya Chen</strong><small>Executive Director</small></span><MoreHorizontal size={19} /></button>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14} /><strong>{tab}</strong></div><div className="topbar-right"><span className="today"><CalendarDays size={15} /> Monday, December 14, 2026</span><button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button><button className="icon-button" aria-label="Settings"><Settings2 size={18} /></button></div></header>

        {tab === 'Home' && <div className="page-content">
          <div className="page-heading"><div><div className="eyebrow">MONDAY, DECEMBER 14</div><h1>Good morning, Maya<span className="heading-dot">.</span></h1><p className="page-subtitle">Here’s what needs your attention today.</p></div><button className="quiet-button" onClick={() => { setEmptyNeeds(!emptyNeeds); if (!emptyNeeds) setRecords((current) => current.filter((record) => record.status !== 'needs')); else setRecords((current) => [...current, initialRecords[1]]) }}><Sparkles size={16} /> {emptyNeeds ? 'Restore sample' : 'Preview empty state'}</button></div>

          <section className="summary-strip" aria-label="Relationship overview">
            <SummaryItem label="Ready to send" count={ready.length} icon={<CheckCircle2 size={17} />} tone="green" detail="One needs your approval" />
            <SummaryItem label="Needs you" count={emptyNeeds ? 0 : needs.length} icon={<AlertCircle size={17} />} tone="amber" detail={emptyNeeds ? 'You’re all caught up' : 'A decision is needed'} />
            <SummaryItem label="Do not contact" count={locked.length} icon={<LockKeyhole size={17} />} tone="gray" detail="Suppressed from outreach" />
            <SummaryItem label="Waiting on reply" count={2} icon={<Clock3 size={17} />} tone="blue" detail="No action needed yet" />
          </section>

          <div className="lanes-heading"><div><h2>Your follow-ups</h2><span>3 records</span></div><button className="filter-button"><SlidersHorizontal size={15} /> Filters <ChevronDown size={14} /></button></div>
          <section className="lane" aria-labelledby="ready-heading">
            <div className="lane-title"><span className="lane-icon ready-icon"><CheckCircle2 size={17} /></span><h3 id="ready-heading">Ready for follow-up</h3><span className="lane-count">{ready.length}</span><p>Messages grounded in what they actually said.</p></div>
            {ready.map((record) => <article key={record.id} className="record-card ready-card">
              <div className="record-top"><div className="record-name-group"><button className="record-name" onClick={() => setSelected(record)}>{record.name}<ArrowUpRight size={14} /></button><span className="status-pill status-ready"><CheckCircle2 size={13} /> Ready to send</span></div><button className="more-button" aria-label={`More options for ${record.name}`}><MoreHorizontal size={18} /></button></div>
              <blockquote className="support-quote"><span className="quote-mark">“</span><span>{record.quote.replace(/^“|”$/g, '')}</span><span className="quote-source">{record.source}</span></blockquote>
              <div className={`draft-box ${editing ? 'is-editing' : ''}`}><div className="draft-header"><span><MessageSquareText size={14} /> DRAFT REPLY</span><button onClick={() => setEditing(!editing)}>{editing ? 'Done editing' : 'Edit draft'}</button></div>{editing ? <textarea aria-label="Edit draft reply" value={draft} onChange={(event) => setDraft(event.target.value)} rows={5} /> : <p>{draft}</p>}</div>
              <div className="record-meta"><div className="next-action"><span className="meta-label">NEXT ACTION</span><strong>Send sponsorship overview</strong><span className={`due-chip ${overdueDemo ? 'overdue' : ''}`}><CalendarDays size={13} /> {overdueDemo ? 'Overdue · Dec 12' : 'Send by Dec 16'}</span></div><div className="owner"><span className="meta-label">OWNER</span><span className="owner-line"><span className="mini-avatar">MC</span>Maya Chen</span><span className="follow-date">Follow up Dec 22</span></div></div>
              <div className="card-footer"><button className="text-action" onClick={() => setSelected(record)}>View record <ArrowRight size={14} /></button><button className="approve-button" onClick={() => setApproveOpen(true)}><Check size={16} /> Approve</button></div>
            </article>)}
            {ready.length === 0 && <div className="empty-lane"><span className="empty-check"><Check size={19} /></span><div><strong>Nothing ready to send</strong><p>New follow-ups will show up here when they’re ready.</p></div></div>}
          </section>

          <section className="lane" aria-labelledby="needs-heading">
            <div className="lane-title"><span className="lane-icon needs-icon"><AlertCircle size={17} /></span><h3 id="needs-heading">Needs you</h3><span className="lane-count">{emptyNeeds ? 0 : needs.length}</span><p>A decision only you can make.</p></div>
            {emptyNeeds || needs.length === 0 ? <div className="empty-lane"><span className="empty-check"><Check size={19} /></span><div><strong>Nothing needs you right now</strong><p>All caught up. We’ll flag anything that needs your judgment.</p></div></div> : needs.map((record) => <article key={record.id} className="record-card needs-card"><div className="record-top"><div className="record-name-group"><button className="record-name" onClick={() => setSelected(record)}>{record.name}<ArrowUpRight size={14} /></button><span className="status-pill status-needs"><AlertCircle size={13} /> Needs your decision</span></div></div><blockquote className="support-quote"><span className="quote-mark">“</span><span>{record.quote.replace(/^“|”$/g, '')}</span><span className="quote-source">{record.source}</span></blockquote><div className="route-reason"><span className="route-label"><ShieldCheck size={14} /> WHY THIS CAME TO YOU</span><p>{record.detail}. No reply has been drafted or sent.</p></div><div className="card-footer"><button className="text-action" onClick={() => setSelected(record)}>View record <ArrowRight size={14} /></button><button className="decide-button" onClick={() => markDecided(record.id)}><Check size={15} /> Mark decided</button></div></article>)}
          </section>

          <section className="lane" aria-labelledby="locked-heading">
            <div className="lane-title"><span className="lane-icon locked-icon"><LockKeyhole size={17} /></span><h3 id="locked-heading">Do not contact</h3><span className="lane-count">{locked.length}</span><p>Opted out. Outreach is turned off.</p></div>
            {locked.map((record) => <article key={record.id} className="record-card locked-card" aria-label={`${record.name}, locked, do not contact`}><div className="record-top"><div className="record-name-group"><span className="record-name locked-name">{record.name}</span><span className="status-pill status-locked"><LockKeyhole size={13} /> Suppressed</span></div><LockKeyhole size={17} className="lock-indicator" /></div><blockquote className="support-quote"><span className="quote-mark">“</span><span>{record.quote.replace(/^“|”$/g, '')}</span><span className="quote-source">{record.source}</span></blockquote><div className="locked-note"><LockKeyhole size={14} /><span>Opt-out recorded Dec 11, 2026. This record cannot receive outreach.</span></div></article>)}
          </section>
          <footer className="page-footer"><span><ShieldCheck size={14} /> Every message needs your approval before it can be sent.</span><button onClick={() => setOverdueDemo(!overdueDemo)}>{overdueDemo ? 'Clear overdue preview' : 'Preview overdue follow-up'}</button></footer>
        </div>}

        {tab === 'Donors' && <div className="page-content donors-page"><div className="page-heading"><div><div className="eyebrow">RELATIONSHIPS</div><h1>Donors<span className="heading-dot">.</span></h1><p className="page-subtitle">A thoughtful view of each giving relationship.</p></div><button className="quiet-button"><Plus size={16} /> Add donor</button></div><div className="donor-layout"><section className="donor-main"><article className="donor-card"><div className="donor-profile"><span className="donor-avatar">AR</span><div><h2>Alex Reyes</h2><p>Individual donor <span className="dot-sep">·</span> Since 2022</p></div><button className="more-button donor-more" aria-label="More donor options"><MoreHorizontal size={18} /></button></div><div className="donor-stats"><div><span className="meta-label">2026 GIVING</span><strong className="gift-total">$50</strong></div><div><span className="meta-label">TOTAL GIFTS</span><strong>3 gifts</strong></div><div><span className="meta-label">LAST GIFT</span><strong>Oct 3, 2026</strong></div></div><div className="section-heading"><h3>Giving history</h3><span className="duplicate-badge"><CheckCircle2 size={13} /> 1 duplicate removed</span></div><div className="gift-list"><div className="gift-row"><span className="gift-icon"><HeartHandshake size={16} /></span><span className="gift-info"><strong>Fall community fund</strong><small>Oct 3, 2026 <span>·</span> Online</small></span><strong className="gift-amount">$25.00</strong></div><div className="gift-row"><span className="gift-icon"><HeartHandshake size={16} /></span><span className="gift-info"><strong>Spring community fund</strong><small>Apr 18, 2026 <span>·</span> Online</small></span><strong className="gift-amount">$25.00</strong></div><div className="gift-row"><span className="gift-icon"><HeartHandshake size={16} /></span><span className="gift-info"><strong>Welcome gift</strong><small>Nov 9, 2022 <span>·</span> Online</small></span><strong className="gift-amount">$25.00</strong></div></div><div className="history-footnote"><span className="info-dot">i</span> One duplicate transaction was removed from this history.</div></article>
              <article className="capacity-card"><div className="section-heading"><div><h3>Giving capacity</h3><p>Keep estimates separate from what a donor has told you.</p></div><button className="small-edit" onClick={() => setEditing(!editing)}>{editing ? 'Done' : 'Edit fields'}</button></div><div className="capacity-grid"><CapacityField label="Past gifts" value="$50" helper="Recorded giving" /><CapacityField label="Stated range" value="Not shared" helper="Directly shared by Alex" /><CapacityField label="Interest in a larger gift" value="Not discussed" helper="No conversation yet" /><CapacityField label="Unknown" value="Capacity not researched" helper="No estimate on file" /></div></article></section>
            <aside className="donor-aside"><article className="permissions-card"><div className="permissions-heading"><span className="permissions-icon"><ShieldCheck size={17} /></span><div><h3>Contact permissions</h3><p>Respect their preferences.</p></div></div><PermissionRow title="Appeals" description={appeals ? 'Appeal messages are allowed.' : 'Blocked · Appeals are turned off for Alex.'} checked={appeals} onChange={() => setAppeals(!appeals)} reason={!appeals ? 'Alex has not opted in to fundraising appeals.' : undefined} /><PermissionRow title="Program updates" description={updates ? 'Program updates are welcome.' : 'Program updates are turned off.'} checked={updates} onChange={() => setUpdates(!updates)} /></article><article className="donor-notes"><div className="section-heading"><h3>Recent notes</h3><button className="small-edit">Add note</button></div><div className="timeline-item"><span className="timeline-dot" /><div><p>Prefers updates about the youth arts program.</p><small>Added by Maya Chen <span>·</span> Sep 18</small></div></div><div className="timeline-item"><span className="timeline-dot" /><div><p>Met at the community open house.</p><small>Added by Maya Chen <span>·</span> Apr 20</small></div></div><button className="view-all">View all notes <ArrowRight size={14} /></button></article></aside></div></div>}

        {tab === 'Outbox' && <div className="page-content outbox-page"><div className="page-heading"><div><div className="eyebrow">APPROVED MESSAGES</div><h1>Outbox<span className="heading-dot">.</span></h1><p className="page-subtitle">A record of messages you approved to send.</p></div><button className="export-button" onClick={exportMessages} disabled={filteredOutbox.length === 0}><Download size={16} /> Export</button></div><div className="outbox-toolbar"><div className="outbox-count"><span className="outbox-check"><CheckCircle2 size={17} /></span><div><strong>{filteredOutbox.length} approved {filteredOutbox.length === 1 ? 'message' : 'messages'}</strong><small>Only messages you approved appear here.</small></div></div><label className="search-box"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search messages" aria-label="Search approved messages" /></label></div>{filteredOutbox.length === 0 ? <div className="outbox-empty"><span className="empty-check"><FileText size={19} /></span><h2>No approved messages yet</h2><p>Once you approve a draft, it will appear here for review and export.</p><button className="text-action" onClick={() => setTab('Home')}>Go to follow-ups <ArrowRight size={14} /></button></div> : <div className="outbox-list">{filteredOutbox.map((item) => <article className="outbox-row" key={item.name}><span className="sent-icon"><Check size={16} /></span><div className="outbox-row-main"><div className="outbox-row-title"><strong>{item.name}</strong><span className="status-pill status-ready"><CheckCircle2 size={13} /> Approved</span></div><small>Approved Dec 14, 2026 <span>·</span> By Maya Chen</small><p>{item.content}</p></div><button className="icon-button" aria-label="View approved message"><ArrowUpRight size={17} /></button></article>)}</div>}<div className="outbox-safety"><ShieldCheck size={16} /><span>Approval is recorded here. Sending is a separate, explicit step.</span></div></div>}
      </section>

      {selected && <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><aside className="record-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title"><div className="drawer-header"><button className="back-button" onClick={() => setSelected(null)}><ArrowLeft size={16} /> Back to follow-ups</button><button className="icon-button" aria-label="Close record" onClick={() => setSelected(null)}><X size={18} /></button></div><div className="drawer-content"><span className={`status-pill status-${selected.status}`}>{iconFor(selected.status, 13)} {selected.status === 'ready' ? 'Ready to send' : selected.status === 'needs' ? 'Needs your decision' : 'Suppressed'}</span><h2 id="drawer-title">{selected.name}</h2><p className="drawer-kind">Organization <span>·</span> Relationship record</p><div className="drawer-section"><h3>Stage</h3><div className="stage-line"><span className="stage-dot complete"><Check size={11} /></span><span>New conversation</span><span className="stage-line-fill" /><span className="stage-dot current" /><strong>Follow-up</strong><span className="stage-line-fill" /><span className="stage-dot" /><span>Commitment</span></div></div><div className="drawer-section"><h3>Source</h3><a className="source-link" href="#source" onClick={(event) => event.preventDefault()}><Mail size={16} /><span>{selected.source}<small>Open original message</small></span><ArrowUpRight size={14} /></a></div><div className="drawer-section"><h3>Contact permissions</h3><div className="permission-summary"><ShieldCheck size={16} /><span>Outreach permitted</span><CheckCircle2 size={15} /></div><small className="drawer-hint">See contact preferences before approving any message.</small></div><div className="drawer-section"><h3>Next action</h3><div className="drawer-action"><span><CalendarDays size={15} /></span><div><strong>{selected.status === 'ready' ? 'Send sponsorship overview' : selected.status === 'needs' ? 'Decide on naming-rights response' : 'No outreach'}</strong><small>{selected.status === 'ready' ? `Due ${selected.date} · Follow up Dec 22` : selected.status === 'needs' ? 'Waiting on your decision' : 'Contact has opted out'}</small></div></div></div><div className="drawer-section"><div className="section-heading"><h3>Timeline</h3><button className="small-edit">Add note</button></div><div className="timeline-item"><span className="timeline-dot" /><div><p>{selected.quote.replace(/[“”]/g, '')}</p><small>{selected.source} <span>·</span> Message received</small></div></div><div className="timeline-item"><span className="timeline-dot" /><div><p>{selected.detail}</p><small>Recorded by Maya Chen <span>·</span> Dec 14</small></div></div></div></div></aside></div>}

      {approveOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setApproveOpen(false) }}><section className="approve-modal" role="dialog" aria-modal="true" aria-labelledby="approve-title"><button className="modal-close icon-button" aria-label="Close approval dialog" onClick={() => setApproveOpen(false)}><X size={18} /></button><span className="modal-icon"><ShieldCheck size={22} /></span><div className="eyebrow">FINAL REVIEW</div><h2 id="approve-title">Approve this message?</h2><p className="modal-intro">You’re approving the draft for <strong>Juniper Co-op</strong>. It will be recorded in your Outbox.</p><div className="approval-preview"><div className="preview-label"><FileText size={14} /> MESSAGE PREVIEW</div><p>{draft}</p></div><div className="modal-safety"><LockKeyhole size={15} /><span>Approval records your decision. It does not send the message automatically.</span></div><div className="modal-actions"><button className="cancel-button" onClick={() => setApproveOpen(false)}>Go back</button><button className="approve-button" onClick={confirmApprove}><Check size={16} /> Approve message</button></div></section></div>}

      {toastVisible && <div className="toast-message" role="status"><span className="toast-check"><Check size={15} /></span><span><strong>Approved and saved to Outbox</strong><small>The message is ready for your next step.</small></span><button aria-label="Dismiss notification" onClick={() => setToastVisible(false)}><X size={15} /></button></div>}
    </main>
  )
}

function SummaryItem({ label, count, icon, tone, detail }: { label: string; count: number; icon: React.ReactNode; tone: string; detail: string }) {
  return <div className="summary-item"><div className="summary-top"><span className={`summary-icon ${tone}`}>{icon}</span><strong className="summary-count">{count}</strong></div><div className="summary-label">{label}</div><div className="summary-detail">{detail}</div></div>
}

function CapacityField({ label, value, helper }: { label: string; value: string; helper: string }) {
  return <div className="capacity-field"><span className="meta-label">{label}</span><strong>{value}</strong><small>{helper}</small></div>
}

function PermissionRow({ title, description, checked, onChange, reason }: { title: string; description: string; checked: boolean; onChange: () => void; reason?: string }) {
  return <div className="permission-row"><div className="permission-copy"><strong>{title}</strong><span>{description}</span>{reason && <small className="permission-reason"><LockKeyhole size={12} /> {reason}</small>}</div><button className={`switch ${checked ? 'on' : ''}`} role="switch" aria-checked={checked} aria-label={`${title} permission`} onClick={onChange}><span /></button></div>
}
