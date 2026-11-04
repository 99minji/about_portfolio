"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import avatar from "../../../public/assets/images/avatar.png";

import { Icon } from "./Icon";

export function ProfileSidebar() {
  const [contactsOpen, setContactsOpen] = useState(false);

  return (
    <aside className={`profile-panel${contactsOpen ? " contacts-open" : ""}`} aria-label="프로필">
      <div className="profile-intro">
        <Link className="profile-avatar" href="/#about" aria-label="구민지 소개">
          <Image src={avatar} alt="구민지의 프로필 아바타" width={150} height={150} priority />
        </Link>
        <div className="profile-name">
          <Link href="/#about" aria-label="구민지"><h1>구민지</h1></Link>
          <p>Frontend Developer</p>
        </div>
      </div>
      <button className="contacts-toggle" type="button" aria-expanded={contactsOpen} aria-controls="profile-contacts" onClick={() => setContactsOpen(!contactsOpen)}>
        <span>연락처 보기</span><Icon name="chevron" />
      </button>
      <div className="profile-contacts" id="profile-contacts">
        <div className="profile-divider" />
        <ul className="contact-facts">
          <li><span className="icon-box"><Icon name="mail" /></span><div><span className="fact-label">EMAIL</span><a href="mailto:rnalswl96@naver.com">rnalswl96@naver.com</a></div></li>
          <li><span className="icon-box"><Icon name="code" /></span><div><span className="fact-label">FOCUS</span><p>React · React Native</p></div></li>
        </ul>
        <a className="profile-github" href="https://github.com/99minji" target="_blank" rel="noreferrer" aria-label="GitHub 프로필 새 탭"><Icon name="github" /><span>GitHub</span><Icon name="arrow" /></a>
      </div>
    </aside>
  );
}
