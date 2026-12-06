import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Delete your Mitzone account' };

export default function MitzoneDeleteAccountPage() {
  return (
    <>
      <h1>Delete your Mitzone account</h1>
      <p>You can request permanent deletion of your Mitzone account and associated data even if you no longer have the app.</p>

      <h2>Request deletion by email</h2>
      <ol>
        <li>Email <a href="mailto:josemolina0425@gmail.com?subject=Mitzone%20account%20deletion">josemolina0425@gmail.com</a> with the subject “Mitzone account deletion.”</li>
        <li>Send it from the email address you use to sign in to Mitzone, if you can. Ask us to delete your account. If you no longer have access to that email address, tell us so we can work with you to verify the request.</li>
      </ol>
      <p>Do not send your password or a verification code.</p>

      <h2>Delete from the app</h2>
      <p>Open Mitzone, go to <strong>Settings → Delete account</strong>, and confirm.</p>

      <h2>What gets deleted</h2>
      <p>Deletion removes your account and linked data, including your profile, presence, connections, conversations and messages, notifications and device messaging tokens. Limited records may be kept as needed for security, abuse prevention or legal obligations.</p>
      <p><Link href={{ pathname: "/mitzone/privacy" }}>Read the Mitzone Privacy Policy</Link>.</p>
    </>
  );
}
