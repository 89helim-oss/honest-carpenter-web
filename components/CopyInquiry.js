'use client';
import { useState } from 'react';

export default function CopyInquiry({ text, phone }) {
  const [msg, setMsg] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMsg('복사했습니다. 문자 창에 붙여넣어 주세요.');
    } catch {
      setMsg('복사가 막혔습니다. 위 양식을 길게 눌러 직접 복사해 주세요.');
    }
  }
  const smsHref = `sms:${phone}?&body=${encodeURIComponent(text)}`;
  return (
    <div className="inq-actions">
      <button type="button" className="btn" onClick={copy}>양식 복사</button>
      <a className="btn btn-solid" href={smsHref}>문자 보내기</a>
      <p role="status" className="inq-msg">{msg}</p>
    </div>
  );
}
