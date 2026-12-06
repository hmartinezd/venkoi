import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Mitzone Privacy Policy' };

export default function MitzonePrivacyPage() {
  return (
    <>
      <h1>Mitzone Privacy Policy</h1>
      <p>This policy covers Mitzone, the Android app published by Venkoi.</p>

      <h2>What we collect and why</h2>
      <ul>
        <li><strong>Account and profile:</strong> We use your email address and account ID to authenticate you and maintain your account. We store profile details you choose to provide to support in-app discovery and connections.</li>
        <li><strong>Location and activity:</strong> With your permission, Mitzone uses your current device location for nearby discovery. That permission alone does not make you visible to other users. When you choose to turn on “I’m here,” Mitzone sends current coordinates to its backend to determine nearby place and activity context. Presence is foreground-only. Mitzone does not show other users your exact coordinates or maintain a raw location history. You can stop presence or revoke location permission.</li>
        <li><strong>Connections and safety:</strong> We process encounter and participation records, connection requests, connections, messages, blocks and reports to deliver those features, enforce safety controls and investigate reports. The app shares profile and activity context through its discovery and connection features; direct messages are available to the people in the conversation.</li>
        <li><strong>Notifications and diagnostics:</strong> We use device messaging tokens to deliver notifications. Where enabled, analytics and crash reporting process app interactions, technical identifiers, device or app information and crash diagnostics to understand usage and fix problems. When configured and available on your Android device, Firebase Analytics may also collect the Google Advertising ID to measure app usage and performance.</li>
      </ul>

      <h2>Service providers and sharing</h2>
      <p>Supabase provides authentication, backend services and data storage. Mitzone uses Firebase for notifications and, where enabled, analytics and crash reporting. The backend uses location-based requests with Google Places and Ticketmaster to find nearby places and events. These providers receive the information needed for their functions. We do not sell personal data.</p>

      <h2>Retention and deletion</h2>
      <p>We retain account and app records while needed to operate the service. When your account is deleted, Mitzone deletes the account and associated records, including the linked profile, presence, connections, conversations and messages, notifications and device tokens. Limited records may be kept as needed for security, abuse prevention or legal obligations. Deleting your account does not clear unrelated files or copies you kept on your device.</p>
      <p>You can delete your account in the app under <strong>Settings → Delete account</strong>, or <Link href={{ pathname: "/mitzone/delete-account" }}>request deletion on the web</Link> without reinstalling the app.</p>

      <h2>Contact</h2>
      <p>For privacy questions or requests, email <a href="mailto:josemolina0425@gmail.com">josemolina0425@gmail.com</a>.</p>
    </>
  );
}
