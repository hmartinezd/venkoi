import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Mitzone Child Safety Standards' };

export default function MitzoneChildSafetyPage() {
  return (
    <>
      <h1>Mitzone Child Safety Standards</h1>
      <p>Mitzone prohibits all forms of child sexual abuse and exploitation (CSAE). These standards apply to all users and all activity on Mitzone, including profiles, interactions and private messages.</p>

      <h2>What is prohibited</h2>
      <ul>
        <li>Sexual grooming, solicitation, coercion, sextortion, trafficking, or any other sexual abuse or exploitation of a child.</li>
        <li>Creating, requesting, possessing, offering, or sharing child sexual abuse material (CSAM) through Mitzone, including links to it or digitally generated material.</li>
        <li>Using Mitzone to arrange, facilitate, or encourage any of the above.</li>
      </ul>

      <h2>How to report a concern</h2>
      <p>In Mitzone, open the person’s profile, choose <strong>Report user</strong>, select <strong>Safety concern</strong>, and tap <strong>Submit report</strong>. If you cannot use the in-app option, email <a href="mailto:hello@venkoi.com?subject=Mitzone%20child%20safety">hello@venkoi.com</a> with the subject “Mitzone child safety.” Describe what happened and, if known, include the username and where the incident occurred. Do not attach, download, or forward suspected child sexual abuse material.</p>
      <p>If a child is in immediate danger, contact local emergency services. Do not wait for a response from Mitzone.</p>

      <h2>How these standards are enforced</h2>
      <p>Violations may result in content removal and account restrictions, suspension, or termination. When Mitzone becomes aware of actual child sexual abuse material on the service, our policy is to remove it and report it to the appropriate authority as required by applicable law.</p>
    </>
  );
}
