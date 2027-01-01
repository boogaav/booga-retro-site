import{o as e,r as t}from"./rolldown-runtime-C_s2cVnS.js";import{n,t as r}from"./jsx-runtime-CMaQg7dW.js";import{A as i,Dt as a,Lt as o,Mt as s,Rt as c,S as l,Vt as u,g as d}from"./useActiveWallet-CEs8euQ3-Bta6Y3-2.js";import{t as f}from"./createLucideIcon-DmNNZQFn.js";import{t as p}from"./circle-check-big-BR2wXS_n.js";import{t as m}from"./fingerprint-pattern-Cp7j1QKS.js";import"./context-Cdw68BC2-DVQ-VHhn.js";import{t as h}from"./modal-context-DHfp-mFQ-CWB5jhzp.js";import{o as g}from"./usePrivy-M_PmvaAd-CNV9Qefk.js";import{t as _}from"./ScreenLayout-Dy-3vlz4-CVM9pFWl.js";import{n as v,t as y}from"./TodoList-CgrU7uwu-f0103nzd.js";var b=f(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),x=t({DoubleIconWrapper:()=>M,LinkButton:()=>P,LinkPasskeyScreen:()=>j,LinkPasskeyView:()=>w,default:()=>j}),S=r(),C=e(n(),1);l();var w=({passkeys:e,name:t,isLoading:n,errorReason:r,success:i,expanded:a,onLinkPasskey:o,onUnlinkPasskey:s,onExpand:c,onBack:l,onClose:u})=>i?(0,S.jsx)(_,{title:`Passkeys updated`,icon:p,iconVariant:`success`,primaryCta:{label:`Done`,onClick:u},onClose:u,watermark:!0}):a?(0,S.jsx)(_,{icon:m,title:`Your passkeys`,onBack:l,onClose:u,watermark:!0,children:(0,S.jsx)(k,{passkeys:e,expanded:a,onUnlink:s,onExpand:c})}):(0,S.jsxs)(_,{icon:m,title:`Set up passkey verification`,subtitle:`Verify with passkey`,primaryCta:{label:`Add new passkey`,onClick:o,loading:n},onClose:u,watermark:!0,helpText:r||void 0,children:[e.length===0?(0,S.jsx)(A,{}):(0,S.jsx)(T,{children:(0,S.jsx)(k,{passkeys:e,expanded:a,onUnlink:s,onExpand:c})}),t?(0,S.jsxs)(E,{children:[(0,S.jsx)(D,{children:`New Passkey Name`}),(0,S.jsx)(O,{children:t})]}):null]}),T=c.div`
  margin-bottom: 0.75rem;
`,E=c.div`
  margin-top: 0.25rem;
`,D=c.div`
  color: var(--privy-color-foreground-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
  margin-bottom: 0.25rem;
`,O=c.div`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  line-height: 1.25rem;
`,k=({passkeys:e,expanded:t,onUnlink:n,onExpand:r})=>{let[i,a]=(0,C.useState)([]),o=t?e.length:2;return(0,S.jsxs)(`div`,{children:[(0,S.jsx)(I,{children:`Your passkeys`}),(0,S.jsxs)(F,{children:[e.slice(0,o).map((e=>{return(0,S.jsxs)(z,{children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(L,{children:(t=e,t.authenticatorName?t.createdWithBrowser?`${t.authenticatorName} on ${t.createdWithBrowser}`:t.authenticatorName:t.createdWithBrowser?t.createdWithOs?`${t.createdWithBrowser} on ${t.createdWithOs}`:`${t.createdWithBrowser}`:`Unknown device`)}),(0,S.jsxs)(R,{children:[`Last used:`,` `,(e.latestVerifiedAt??e.firstVerifiedAt)?.toLocaleString()??`N/A`]})]}),(0,S.jsx)(V,{disabled:i.includes(e.credentialId),onClick:()=>(async e=>{a((t=>t.concat([e]))),await n(e),a((t=>t.filter((t=>t!==e))))})(e.credentialId),children:i.includes(e.credentialId)?(0,S.jsx)(d,{}):(0,S.jsx)(b,{size:16})})]},e.credentialId);var t})),e.length>2&&!t&&(0,S.jsx)(P,{onClick:r,children:`View all`})]})]})},A=()=>(0,S.jsxs)(y,{style:{color:`var(--privy-color-foreground)`},children:[(0,S.jsx)(v,{children:`Verify with Touch ID, Face ID, PIN, or hardware key`}),(0,S.jsx)(v,{children:`Takes seconds to set up and use`}),(0,S.jsx)(v,{children:`Use your passkey to verify transactions and login to your account`})]}),j={component:()=>{let{user:e}=i(),{unlink:t}=g(),{linkWithPasskey:n,closePrivyModal:r}=u(),{data:o}=h(),c=e?.linkedAccounts.filter((e=>e.type===`passkey`)),[l,d]=(0,C.useState)(!1),[f,p]=(0,C.useState)(``),[m,_]=(0,C.useState)(!1),[v,y]=(0,C.useState)(!1);return(0,C.useEffect)((()=>{c.length===0&&y(!1)}),[c.length]),(0,S.jsx)(w,{passkeys:c,name:o?.passkeyAuthModalData?.name,isLoading:l,errorReason:f,success:m,expanded:v,onLinkPasskey:()=>{d(!0),n({name:o?.passkeyAuthModalData?.name}).then((()=>_(!0))).catch((e=>{if(e instanceof s){if(e.privyErrorCode===a.CANNOT_LINK_MORE_OF_TYPE)return void p(`Cannot link more passkeys to account.`);if(e.privyErrorCode===a.PASSKEY_NOT_ALLOWED)return void p(`Passkey request timed out or rejected by user.`)}p(`Unknown error occurred.`)})).finally((()=>{d(!1)}))},onUnlinkPasskey:async e=>(d(!0),await t({credentialId:e}).then((()=>_(!0))).catch((e=>{e instanceof s&&e.privyErrorCode===a.MISSING_MFA_CREDENTIALS?p(`Cannot unlink a passkey enrolled in MFA`):p(`Unknown error occurred.`)})).finally((()=>{d(!1)}))),onExpand:()=>y(!0),onBack:()=>y(!1),onClose:()=>r()})}},M=c.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 90px;
  border-radius: 50%;
  svg + svg {
    margin-left: 12px;
  }
  > svg {
    z-index: 2;
    color: var(--privy-color-accent) !important;
    stroke: var(--privy-color-accent) !important;
    fill: var(--privy-color-accent) !important;
  }
`,N=o`
  && {
    width: 100%;
    font-size: 0.875rem;
    line-height: 1rem;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    justify-content: center;

    padding: 6px 8px;
    background-color: var(--privy-color-background);
    transition: background-color 200ms ease;
    color: var(--privy-color-accent) !important;

    :focus {
      outline: none;
      box-shadow: none;
    }
  }
`,P=c.button`
  ${N}
`,F=c.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.8rem;
  padding: 0.5rem 0rem 0rem;
  flex-grow: 1;
  width: 100%;
`,I=c.div`
  line-height: 20px;
  height: 20px;
  font-size: 1em;
  font-weight: 450;
  display: flex;
  justify-content: flex-beginning;
  width: 100%;
`,L=c.div`
  font-size: 1em;
  line-height: 1.3em;
  font-weight: 500;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`,R=c.div`
  font-size: 0.875rem;
  line-height: 1rem;
  color: #64668b;
  padding: 0.2em 0;
`,z=c.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1em;
  gap: 10px;
  font-size: 0.875rem;
  line-height: 1rem;
  text-align: left;
  border-radius: 8px;
  border: 1px solid #e2e3f0 !important;
  width: 100%;
  height: 5em;
`,B=o`
  :focus,
  :hover,
  :active {
    outline: none;
  }
  display: flex;
  width: 2em;
  height: 2em;
  justify-content: center;
  align-items: center;
  svg {
    color: var(--privy-color-error);
  }
  svg:hover {
    color: var(--privy-color-foreground-3);
  }
`,V=c.button`
  ${B}
`;export{P as n,x as r,M as t};