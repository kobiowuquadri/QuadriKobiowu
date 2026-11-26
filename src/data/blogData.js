/**
 * @typedef {Object} BlogSection
 * @property {string} heading
 * @property {string[]} paragraphs
 * @property {{ label: string, text: string }} [example]
 *
 * @typedef {Object} BlogPost
 * @property {string} slug
 * @property {string} category
 * @property {string} title
 * @property {string} summary
 * @property {string} introduction
 * @property {BlogSection[]} sections
 * @property {{ title: string, url: string }} reference
 */

/** @type {BlogPost[]} */
export const blogPosts = [
  {
    slug: 'permissions-for-an-ai-support-assistant',
    category: 'Platform security',
    title: 'What should an AI support assistant be allowed to do?',
    summary: 'A permission model for a support assistant that can read a ticket, find an answer and draft a reply.',
    introduction: 'Suppose a support team wants a first draft for every incoming ticket. The model needs the ticket and the relevant help article. Giving it the same account as a support manager would also let it close cases, issue credits and send mail. Those extra permissions creep in if the team starts with an API key before it defines the job.',
    sections: [
      {
        heading: 'List the actions behind a single reply',
        paragraphs: [
          'Walk through a ticket about a missed delivery. A support agent opens the assigned case, looks up the delivery policy, drafts a response and checks the address before sending. Now give each of those verbs an owner. The application loads the assigned case. The assistant searches approved help articles and proposes text. The agent chooses the recipient and sends.',
          'That division gives the tool interface a useful shape. A draft operation accepts a ticket reference and text. The application resolves the workspace from the signed-in session, checks the agent’s access to that ticket and supplies the allowed destination. A generated workspace identifier carries no authority.',
        ],
      },
      {
        heading: 'Check permissions when the action runs',
        paragraphs: [
          'A ticket can change owners while the draft is being generated. Check access again before saving the draft. If the ticket has moved to another team, discard the pending write and tell the agent why. The same check belongs in the service used by background workers and the web interface so both paths enforce the same rule.',
          'At send time, show the destination and full message to the agent. Require their existing send permission and associate their confirmation with that exact version. Editing the recipient or regenerating the text should take the message back to review.',
        ],
      },
      {
        heading: 'Give support a record they can use',
        paragraphs: [
          'If an agent asks why a draft vanished, a useful event record includes the ticket reference, acting user, action, time and decision. A reason such as “ticket reassigned” explains the outcome without copying the customer’s message into another database.',
          'Before release, exercise three cases with test accounts. An assigned agent saves a draft. A reassigned agent loses access during generation. A reviewer edits an approved draft and must confirm again. Each case has a visible outcome that support and engineering can agree on.',
        ],
      },
    ],
    reference: {
      title: 'OWASP guidance on excessive agency',
      url: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/',
    },
  },
  {
    slug: 'reading-a-linux-service-failure',
    category: 'Linux operations',
    title: 'Read the journal before restarting a Linux service',
    summary: 'Use a boot, a unit and a time window to work out what happened to a background worker.',
    introduction: 'A queue has stopped moving, but the worker shows up as active. Both observations can be true. The process might be alive while its connection to the queue keeps failing. On a Linux host managed by systemd, a short timeline helps you choose the next check before changing the state of the machine.',
    sections: [
      {
        heading: 'Start with the symptom and its time',
        paragraphs: [
          'Write down the last successful job, the first delayed one and the timezone shown on the dashboard. Confirm that you are looking at the host and worker instance that handled those jobs. A health check for the web process tells you little about the worker on the next host.',
          'On a systemd host, use the actual unit name in place of the example below. The status output gives you the current process state and recent messages. Record the start time. If the process started after the first delay, its current state only describes part of the incident.',
        ],
        example: { label: 'Inspect the unit', text: 'systemctl status orders-worker.service --no-pager' },
      },
      {
        heading: 'Narrow the journal to the incident',
        paragraphs: [
          'For a delay that began in the last 20 minutes of the current boot, select that boot, the unit and the time window. Read the entries in order. A connection timeout followed by retries suggests a different next check from a clean exit followed by a long gap.',
          'If the delay started before a reboot, use journalctl --list-boots to see which boots the journal retained. Select the relevant boot and incident time. Retention settings and your account’s journal permissions affect what you can see.',
        ],
        example: { label: 'Read the current boot', text: 'journalctl --boot --unit=orders-worker.service --since="-20 minutes" --no-pager' },
      },
      {
        heading: 'Check that the work is moving',
        paragraphs: [
          'Follow the first event that explains the symptom. If the worker lost its queue connection, check the queue’s availability at that time. If it exited during a deployment, compare the exit with the rollout log. Keep the observation and your working theory separate in the incident notes.',
          'After the fix, follow one ordinary job from enqueue to completion and check the age of the oldest pending job. That gives the person taking over a way to verify recovery even if the service status has been green all along.',
        ],
      },
    ],
    reference: {
      title: 'systemd journalctl manual',
      url: 'https://www.freedesktop.org/software/systemd/man/latest/journalctl.html',
    },
  },
  {
    slug: 'a-pull-request-maintainers-can-review',
    category: 'Open source',
    title: 'Give a maintainer a pull request they can verify',
    summary: 'One failing example, a focused change and a clear test can make a small contribution much easier to review.',
    introduction: 'Imagine a CSV importer that quietly replaces an opening balance of zero with the account’s default. The patch might fit on one line. The maintainer still needs to know what a blank cell means, how a zero reaches the parser and whether existing imports depend on the old behaviour.',
    sections: [
      {
        heading: 'Find the existing contract',
        paragraphs: [
          'Read the contribution guide, search existing issues and follow a sample row through the importer. Look at nearby tests for missing values. If the project already treats a blank balance as a request for the default, preserve that behaviour. If the intended meaning is unclear, describe the ambiguity in the issue before changing it.',
          'Use a tiny fixture that distinguishes the cases. Choose a nonzero default so the error is visible. Record the zero, a blank and an ordinary nonzero value. Once all three have an agreed meaning, the reviewer knows what the fix must preserve.',
        ],
        example: {
          label: 'Example with a default balance of 25',
          text: 'CSV field       Expected opening balance\n0               0\n(empty)         25\n17              17',
        },
      },
      {
        heading: 'Put the test where the mistake happens',
        paragraphs: [
          'A test of an isolated numeric helper may pass while the import still fails. If the CSV reader converts text before it calls the helper, exercise the same conversion path in the test. Run it against the old implementation first and confirm that zero produces the wrong balance.',
          'Apply the smallest change that satisfies the examples. Review the diff from a fresh reader’s perspective. Formatting an unrelated parser or changing error messages would ask the maintainer to make extra decisions in the same review.',
        ],
      },
      {
        heading: 'Leave a short verification trail',
        paragraphs: [
          'A title such as “Preserve zero opening balances during CSV import” tells a maintainer which behaviour moved. In the description, include the tiny input, the previous result and the command that runs the regression test. State why a blank still uses the default.',
          'When review uncovers another input, add it to the examples and discuss its expected result. That gives the maintainer something concrete to agree with, and the next contributor inherits an executable explanation of the decision.',
        ],
      },
    ],
    reference: {
      title: 'GitHub guidance on making changes easier to review',
      url: 'https://docs.github.com/en/pull-requests/concepts/helping-others-review-your-changes',
    },
  },
];

/** @param {BlogPost} post */
export function readingMinutes(post) {
  const text = [post.introduction, ...post.sections.flatMap(({ heading, paragraphs, example }) => [
    heading, ...paragraphs, example?.text || '',
  ])].join(' ');
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}
