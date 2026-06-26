require('dotenv').config();
const { Client } = require('@notionhq/client');

const notion = new Client({ auth: process.env.NOTION_TOKEN });
const DATABASE_ID = process.env.NOTION_DATABASE_ID;

// All 9 Chapters with Live Links, Checkboxes, AND Detailed Summaries
const bookChapters = [
  {
    part: "Part 1: Energise",
    title: "Chapter 1: Play",
    url: "https://aliabdaal.com/book/play-vibe/",
    summary: "Success doesn't lead to happiness; happiness leads to success. When we reframe our work as 'Play', our brains release dopamine, reducing friction and anxiety. Instead of focusing heavily on outcomes, adopt an experimental mindset. Ask yourself: 'How can I make this task an adventure today?'",
    tasks: [
      "Play Mindset: Identify 1 boring task today and gamify it (add a timer or point system).",
      "Choose Adventure: Reframe a stressful project as an 'experiment' rather than a test."
    ]
  },
  {
    part: "Part 1: Energise",
    title: "Chapter 2: Power",
    url: "https://aliabdaal.com/book/power-vibe/",
    summary: "True confidence and power come from 'Internal Autonomy'—the feeling that you are the director of your life. When you shift your focus from things you cannot control (like exam results or client responses) to inputs you fully control (like hours spent coding), your procrastination vanishes.",
    tasks: [
      "High-Empowerment: List 3 things in your CS projects that you have 100% control over.",
      "Confidence Boost: Write down 1 small win from yesterday before starting work."
    ]
  },
  {
    part: "Part 1: Energise",
    title: "Chapter 3: People",
    url: "https://aliabdaal.com/book/people-vibe/",
    summary: "Human beings are fundamentally social. Relational Energy is the hidden force that multiplies our productivity. Helping others or collaborating on complex bugs doesn't drain time—it actively charges your psychological battery, making solo deep-work sessions much easier later.",
    tasks: [
      "Relational Energy: Schedule a 10-minute sync with a peer to unblock each other's code.",
      "Deep Help: Ask someone 'How can I make your day easier today?'"
    ]
  },
  {
    part: "Part 2: Unblock",
    title: "Chapter 4: Find Courage",
    url: "https://aliabdaal.com/book/unblock-courage/",
    summary: "Fear and inertia are the biggest blockades. We often suffer from 'Affective Forecasting'—overestimating how painful a task will be. The antidote is pure momentum. By committing to just 2 minutes of a dreaded task, you bypass the amygdala's fear response.",
    tasks: [
      "Affective Forecasting: Write what you fear will happen if you start this hard task.",
      "2-Minute Rule: Just open VS Code and write 1 line of code to break inertia."
    ]
  },
  {
    part: "Part 2: Unblock",
    title: "Chapter 5: Find Clarity",
    url: "https://aliabdaal.com/book/unblock-clarity/",
    summary: "Ambiguity breeds procrastination. If a task isn't crystal clear, your brain rejects it. You must define 'Commander's Intent'—the exact parameters of what a finished task looks like. Use the Crystal Ball technique to anticipate failures before they even manifest.",
    tasks: [
      "Commander's Intent: Define exactly what 'Done' looks like for your current feature.",
      "Crystal Ball Technique: Imagine the project failed. Write down why it failed before it happens."
    ]
  },
  {
    part: "Part 2: Unblock",
    title: "Chapter 6: Find Consolation",
    url: "https://aliabdaal.com/book/unblock-consolation/",
    summary: "When failures or mistakes happen, we paralyze ourselves with negative self-talk. Use the 10-10-10 rule to regain perspective. Defuse heavy cognitive friction by converting massive, overwhelming objectives into ridiculously small milestones.",
    tasks: [
      "10-10-10 Rule: Will this mistake matter in 10 minutes? 10 months? 10 years?",
      "Defuse Friction: Break your massive goal into stupidly small, un-failable milestones."
    ]
  },
  {
    part: "Part 3: Sustain",
    title: "Chapter 7: Conserve",
    url: "https://aliabdaal.com/book/sustain-conserve/",
    summary: "Productivity isn't about doing more; it's about managing your limited energy tank. Conduct regular Energy Audits to categorize your daily activities into draining (Red) or life-giving (Green) tasks. Guard your deep-work hours fiercely using pre-commitment devices.",
    tasks: [
      "Energy Audit: Mark your calendar hours as Red (Draining), Green (Energising), or Blue.",
      "Block Procrastination: Use pre-commitment devices to lock yourself out of distractions."
    ]
  },
  {
    part: "Part 3: Sustain",
    title: "Chapter 8: Recharge",
    url: "https://aliabdaal.com/book/sustain-recharge/",
    summary: "Burnout occurs when we rest too late. Rest must be proactive, not reactive. Engage in 'Creative Recharging'—activities with absolutely zero career or monetary metrics. Build a clear evening wind-down ritual to transition your mind out of work mode.",
    tasks: [
      "Creative Recharging: Spend 30 minutes on a hobby that has zero financial or career ROI.",
      "The Calming Ritual: Build a 5-minute wind-down routine before closing your laptop."
    ]
  },
  {
    part: "Part 3: Sustain",
    title: "Chapter 9: Align",
    url: "https://aliabdaal.com/book/sustain-align/",
    summary: "The ultimate form of feel-good productivity is Alignment. Misalignment happens when you work hard on goals that don't match your inner core values. Design an Odyssey Plan—three completely divergent paths for your life—to test where your true compass points.",
    tasks: [
      "The Odyssey Plan: Write down 3 completely different versions of your life for the next 5 years.",
      "Alignment Compass: Ensure your daily tasks match your top 3 core internal values."
    ]
  }
];

async function automateNotionBookTracker() {
  console.log("🚀 ReAct Engine: Initializing Notion Summary Automation for Mohiz...");

  for (const chapter of bookChapters) {
    try {
      // 1. Create the Row in Notion Database
      const response = await notion.pages.create({
        parent: { database_id: DATABASE_ID },
        properties: {
          'Chapter Name': { title: [{ text: { content: chapter.title } }] },
          'Book Part': { select: { name: chapter.part } },
          'Live Reference': { url: chapter.url }
        }
      });

      const pageId = response.id;
      console.log(`\n✅ Created page row for ${chapter.title}`);

      // 2. Prepare the Page Content Blocks (Heading + Summary Paragraph + Heading + Checkboxes)
      const blocksToInject = [
        // Summary Section
        {
          object: 'block',
          type: 'heading_2',
          heading_2: { rich_text: [{ text: { content: "📚 Chapter Summary" } }] }
        },
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [{ text: { content: chapter.summary } }],
            color: "gray_background" // Highlighting summary block beautifully
          }
        },
        // Divider
        { object: 'block', type: 'divider', divider: {} },
        // Actions Section
        {
          object: 'block',
          type: 'heading_2',
          heading_2: { rich_text: [{ text: { content: "⚡ Actionable Tasks" } }] }
        }
      ];

      // Add Task Checkboxes to the blocks list
      chapter.tasks.forEach(task => {
        blocksToInject.push({
          object: 'block',
          type: 'to_do',
          to_do: {
            rich_text: [{ text: { content: task } }],
            checked: false
          }
        });
      });

      // 3. Append everything into the page body in 1 clean API call
      await  notion.blocks.children.append({
        block_id: pageId,
        children: blocksToInject
      });

      console.log(`📥 Injected [Summary] and [Checkboxes] inside ${chapter.title}`);

    } catch (error) {
      console.error(`❌ Error processing ${chapter.title}:`, error.body || error);
    }
  }
  console.log("\n🏁 ReAct Engine: Full Database with Detailed Summaries populated successfully!");
}

automateNotionBookTracker();