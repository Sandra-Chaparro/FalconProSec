/**
 * Scam quizzes. Each option carries a risk from 0 (safe) to 3 (this is where
 * people lose money or an account). Writing guidelines:
 *  - Every option should be something a careful person might really do.
 *  - Do not make the safe answer the longest, or always in the same place.
 *  - Include a genuine message, so "distrust everything" is not a strategy.
 */
export interface QuizOption {
  text: string;
  risk: 0 | 1 | 2 | 3;
  /** Shown in the results when this option was chosen. */
  why: string;
}

export interface QuizQuestion {
  /** The habit this question looks at, used to summarise weak spots. */
  habit: string;
  scenario: string;
  /** Optional message shown as it would arrive. */
  message?: { from: string; text: string };
  ask: string;
  options: QuizOption[];
  /** The point to remember, shown in the results. */
  takeaway: string;
}

export interface Quiz {
  id: string;
  questions: QuizQuestion[];
  /** What to do if this has already happened. */
  recovery: { title: string; steps: string[] };
  sources: { title: string; url: string }[];
  other: { href: string; label: string };
}

export const SHOPPING_QUIZ: Quiz = {
  id: 'online-shopping-scam-quiz',
  questions: [
    {
      habit: 'Checking a seller',
      scenario:
        'A Facebook ad shows last year’s model of a phone you want at 40% off. The page has 48,000 followers and a long list of comments.',
      ask: 'What do you do first?',
      options: [
        {
          text: 'Read the comments to see whether buyers received theirs',
          risk: 2,
          why: 'The page owner can hide or delete complaints, and positive comments can be bought. You would be asking the seller about the seller.',
        },
        {
          text: 'Open the shop and check it has a returns policy and contact details',
          risk: 2,
          why: 'Those pages are easily copied from a real shop. Their presence shows effort, not honesty.',
        },
        {
          text: 'Look up the shop’s name outside Facebook, with the word “complaint”',
          risk: 0,
          why: 'You went to a place the seller does not control. That is where the real experiences are.',
        },
        {
          text: 'Order something cheap from them first as a test',
          risk: 3,
          why: 'A test order hands over the same card details as a big one. For many fake shops the card is the goal.',
        },
      ],
      takeaway:
        'Look for evidence the seller cannot edit. Followers, comments and policies are all under their control.',
    },
    {
      habit: 'Reading trust signals',
      scenario:
        'The shop’s site looks professional. You have a minute to decide whether it is real.',
      ask: 'Which of these would tell you the most?',
      options: [
        {
          text: 'The padlock beside the web address',
          risk: 3,
          why: 'The padlock means the connection is encrypted. Scam sites have it too. It says nothing about who is at the other end.',
        },
        {
          text: 'How long the web address has existed',
          risk: 0,
          why: 'Fake shops are often only weeks old. A free “WHOIS” lookup shows when an address was registered. An old address is not proof, but a new one is a strong warning.',
        },
        {
          text: 'A 4.8-star rating from 2,300 reviews on its product pages',
          risk: 3,
          why: 'Reviews on the shop’s own site are written, chosen or invented by the shop.',
        },
        {
          text: 'A street address and phone number on the contact page',
          risk: 2,
          why: 'Helpful only if you check them. Fake shops often list a real address that belongs to someone else.',
        },
      ],
      takeaway:
        'Ask of each signal: how hard would this be to fake? Age is much harder to fake than appearance.',
    },
    {
      habit: 'Choosing how to pay',
      scenario:
        'You decide to buy from a shop you have never used before. It offers several ways to pay.',
      ask: 'Which would you pick?',
      options: [
        {
          text: 'Debit card, so I only spend money I have',
          risk: 2,
          why: 'Sensible for budgeting, but the money leaves your account straight away, and protection is often weaker than with a credit card.',
        },
        {
          text: 'Credit card',
          risk: 0,
          why: 'Credit cards generally give you the strongest right to dispute a charge if nothing arrives.',
        },
        {
          text: 'Bank transfer, which comes with an extra 10% off',
          risk: 3,
          why: 'A discount for paying by transfer is a discount for giving up your way to get the money back.',
        },
        {
          text: 'A payment app, so they never see my card number',
          risk: 2,
          why: 'It hides your card, but a payment sent as if to a friend usually has no buyer protection.',
        },
      ],
      takeaway:
        'Before paying, ask: if nothing arrives, who can reverse this? If the answer is “only the seller”, stop.',
    },
    {
      habit: 'Noticing when something is off',
      scenario:
        'At checkout your card is declined, although you know there is money available. The page says some banks block the shop and suggests a different card.',
      ask: 'What do you do?',
      options: [
        {
          text: 'Use another card, since banks do block purchases sometimes',
          risk: 3,
          why: 'Some fake shops show “declined” on purpose, to collect a second and third card from the same person.',
        },
        {
          text: 'Ask the shop’s live chat what went wrong',
          risk: 2,
          why: 'If the shop is fake, the chat is part of it, and will keep you going.',
        },
        {
          text: 'Wait an hour and try the same card again',
          risk: 2,
          why: 'If the page is collecting card details, it already has them. Waiting gives someone else time to use the card.',
        },
        {
          text: 'Leave the page and check with my bank',
          risk: 0,
          why: 'Your bank can see whether a payment was really attempted, by whom, and can replace the card.',
        },
      ],
      takeaway:
        'A “declined” message comes from the page, not necessarily from your bank. Only the bank knows.',
    },
    {
      habit: 'Acting in time',
      scenario:
        'Your phone order shows as “delivered” in your city, but nothing came. The shop apologises and asks you to allow 30 more days.',
      ask: 'What do you do?',
      options: [
        {
          text: 'Open a dispute with my card company now',
          risk: 0,
          why: 'Disputes have deadlines. You can start one with your order, the tracking page and the shop’s messages.',
        },
        {
          text: 'Allow the 30 days, since the tracking shows it was shipped',
          risk: 3,
          why: 'Scammers can use tracking numbers for a different parcel sent to your area. The delay may be meant to outlast your dispute window.',
        },
        {
          text: 'Accept the partial refund they offer to settle it',
          risk: 3,
          why: 'Agreeing to a settlement can weaken your dispute, and the partial refund may never come either.',
        },
        {
          text: 'Ask the carrier for proof of delivery and wait for the answer',
          risk: 1,
          why: 'Proof of delivery is useful evidence. Just do not let waiting for it use up your time to dispute.',
        },
      ],
      takeaway:
        'Being asked to wait is not neutral. Your right to dispute has a deadline, and the seller knows it.',
    },
    {
      habit: 'Handling pressure politely',
      scenario:
        'On Marketplace, a local seller has a phone at a fair price. Their profile goes back to 2012. Others are interested, they say, so they ask for a small deposit to hold it.',
      ask: 'What do you do?',
      options: [
        {
          text: 'Pay the deposit, because a profile that old is not a fake',
          risk: 3,
          why: 'Old profiles get stolen precisely because people trust them. The person writing may not be its owner.',
        },
        {
          text: 'Ask for a video of the phone with today’s date, then pay',
          risk: 2,
          why: 'A good instinct, but it only shows that somebody has a phone. It does not get your deposit back.',
        },
        {
          text: 'Say I will pay in full when I see it, and accept I may lose it',
          risk: 0,
          why: 'Being willing to lose the deal is what protects you. A real seller loses nothing by this.',
        },
        {
          text: 'Pay it, but get a written receipt in the chat',
          risk: 2,
          why: 'A receipt from someone you cannot identify is only a message.',
        },
      ],
      takeaway:
        '“Someone else wants it” is sometimes true and always useful to a scammer. Pay when you can see the item.',
    },
    {
      habit: 'Checking who is really speaking',
      scenario:
        'A video ad shows a well-known store announcing that a branch is closing and phones must go. The link has the store’s name followed by “-outlet”.',
      ask: 'What do you do?',
      options: [
        {
          text: 'Watch closely for signs that the video is AI-made',
          risk: 2,
          why: 'Good fakes no longer have reliable flaws, and a real video can be reused with a fake link. Not finding a flaw proves nothing.',
        },
        {
          text: 'Go to the store’s usual site and look for the sale there',
          risk: 0,
          why: 'You skipped the question of whether the ad is real and went to a source you already know.',
        },
        {
          text: 'Send it to a family member to see what they think',
          risk: 1,
          why: 'Pausing to ask is a good habit. But they see the same ad you do, and the link may now reach them too.',
        },
        {
          text: 'Buy just one, since at that price I can afford to be wrong',
          risk: 3,
          why: 'The price is not what you risk. Your card details are worth far more than the phone.',
        },
      ],
      takeaway:
        'You do not have to judge whether an ad is fake. Leave it, and look for the same offer at the source.',
    },
    {
      habit: 'Telling real from fake',
      scenario:
        'You ordered from a store you use often. This email has your correct order number and no link.',
      message: {
        from: 'Email from the store',
        text: 'Your order is running late. New delivery date: Friday. You don’t need to do anything.',
      },
      ask: 'What do you do?',
      options: [
        {
          text: 'Search for the store’s support number and call the first result',
          risk: 2,
          why: 'Scammers place fake support numbers in ads and search results. Take the number from the store’s own site or app.',
        },
        {
          text: 'Reply with my address and order details so nothing goes wrong',
          risk: 2,
          why: 'Nobody asked for that. Volunteering personal details is a habit scammers rely on.',
        },
        {
          text: 'Block my card in case the store has been hacked',
          risk: 1,
          why: 'Safe, but unnecessary here. If every message feels like a threat, it is harder to notice the real ones.',
        },
        {
          text: 'Nothing, or look at the order in the store’s app',
          risk: 0,
          why: 'This one looks genuine: it matches your order and asks you for nothing.',
        },
      ],
      takeaway:
        'The question that separates most real messages from scams is: what does it want me to do?',
    },
  ],
  recovery: {
    title: 'If you already paid a shop like this',
    steps: [
      'Call your bank or card company using the number on your card. Dispute the charge and ask for a new card.',
      'Save the ad, the order confirmation, the tracking page and all messages.',
      'Report the ad on the platform where you saw it. In the United States, also report it at ReportFraud.ftc.gov.',
      'Be careful with anyone who offers to recover your money for a fee. That is often a second scam.',
    ],
  },
  sources: [
    { title: 'US Federal Trade Commission: consumer advice', url: 'https://consumer.ftc.gov/' },
    {
      title: 'BBB: Fake online retailers study',
      url: 'https://www.bbb.org/all/scamstudies/fake_online_retailers_study/online_shopping_fraud_study.html',
    },
  ],
  other: {
    href: '/tools/phishing-awareness-quiz',
    label: 'Try the message & WhatsApp quiz',
  },
};

export const MESSAGE_QUIZ: Quiz = {
  id: 'phishing-awareness-quiz',
  questions: [
    {
      habit: 'Opening links',
      scenario: 'You are expecting a package this week when this arrives.',
      message: {
        from: 'Text message',
        text: 'Your parcel is at our depot. The house number is missing from the label. Please update it today so the driver can deliver tomorrow: [link]',
      },
      ask: 'What do you do?',
      options: [
        {
          text: 'Fill in the address, since it is not sensitive information',
          risk: 3,
          why: 'The address is only the first step. The next page usually asks for a small fee, a card or a code.',
        },
        {
          text: 'Open the link just to see if it shows my real tracking number',
          risk: 2,
          why: 'Opening it can confirm that your number is active, and puts you on a page designed to convince you.',
        },
        {
          text: 'Track it from the order page of the shop where I bought it',
          risk: 0,
          why: 'If there is a real delivery problem, it will appear there too.',
        },
        {
          text: 'Reply and ask which parcel they mean',
          risk: 2,
          why: 'A reply tells the sender that a real, attentive person uses this number.',
        },
      ],
      takeaway:
        'These texts go to thousands of people. Someone is always expecting a package. That it fits your week is not evidence.',
    },
    {
      habit: 'Protecting codes',
      scenario:
        'You are paying a $1.95 redelivery fee on a courier’s page. Your bank, the real one, texts you a code to continue.',
      ask: 'What do you do?',
      options: [
        {
          text: 'Enter it. The code came from my bank, so the payment is protected',
          risk: 3,
          why: 'The code is real, but it proves to the bank that you approve. It may be approving a much larger payment, or adding your card to someone else’s phone.',
        },
        {
          text: 'Start again with a card that has a low limit',
          risk: 2,
          why: 'This limits the loss, but gives a second card to the same page.',
        },
        {
          text: 'Read what the bank says the code is for, then decide',
          risk: 1,
          why: 'Reading it is the right habit, and often reveals the scam. But not every bank’s message is that clear, and your card details are already on the page.',
        },
        {
          text: 'Close the page and call the number on my card',
          risk: 0,
          why: 'The bank can tell you what the code was for and block the card. Major carriers do not normally collect fees this way.',
        },
      ],
      takeaway:
        'A small fee is rarely about the money. It is a reason for you to type in your card and approve a code.',
    },
    {
      habit: 'Protecting your accounts',
      scenario:
        'A delivery page offers updates by WhatsApp. You enter your number, and it shows an eight-character code to type into WhatsApp to confirm it is you.',
      ask: 'What do you do?',
      options: [
        {
          text: 'Leave the page and look at “Linked devices” in WhatsApp',
          risk: 0,
          why: 'That code links another device to your account. The Linked devices list shows whether one was added.',
        },
        {
          text: 'Type it in. I am using the real WhatsApp app, so it is safe',
          risk: 3,
          why: 'The app is real, and that is why this works. Typing the code gives a stranger’s device access to your chats, without needing your password.',
        },
        {
          text: 'Choose the QR code option, so I do not have to share a code',
          risk: 3,
          why: 'Scanning the QR code does the same thing: it links their device to your account.',
        },
        {
          text: 'Ask for the updates by text message instead',
          risk: 2,
          why: 'You avoided the takeover this time, but you are still dealing with the same page, and it has your number.',
        },
      ],
      takeaway:
        'WhatsApp pairing codes and QR codes do one thing: give another device access to your account. No delivery needs that.',
    },
    {
      habit: 'Checking who is really speaking',
      scenario:
        'A close friend writes from their usual WhatsApp chat, just below your last conversation.',
      message: {
        from: 'WhatsApp from a friend',
        text: 'Sorry!! I put your number by mistake and a 6-digit code went to you. Can you send it to me? I’m locked out',
      },
      ask: 'What do you do?',
      options: [
        {
          text: 'Ask something only they would know, then send it',
          risk: 2,
          why: 'Clever, but whoever controls the account may be able to read your old chats and find the answer.',
        },
        {
          text: 'Send it. It is their real account, not a new number',
          risk: 3,
          why: 'It is their real account, but it may no longer be them. The code is the key to your account, and you would be next.',
        },
        {
          text: 'Not send it, and call them on the phone',
          risk: 0,
          why: 'You protected your account, and your friend finds out that theirs may be compromised.',
        },
        {
          text: 'Ignore the message and delete the code',
          risk: 0,
          why: 'Your account is safe. Calling them as well would help them, and everyone else on their contact list.',
        },
      ],
      takeaway:
        'A code sent to your phone is for your account, whatever the story. The chat can be real and the person not.',
    },
    {
      habit: 'Spotting a takeover',
      scenario:
        'Two contacts ask why you sent them a WhatsApp message asking for money. You look, and there is nothing in your chats.',
      ask: 'What do you do first?',
      options: [
        {
          text: 'Tell them somebody is imitating me and to block that number',
          risk: 2,
          why: 'Possible, but if the messages came from your own number, the intruder is still inside your account.',
        },
        {
          text: 'Change the passcode on my phone',
          risk: 2,
          why: 'The intruder is not using your phone. A linked device keeps working whatever your passcode is.',
        },
        {
          text: 'Delete WhatsApp for a few days until it passes',
          risk: 3,
          why: 'This may leave the intruder with access while you can no longer see anything at all.',
        },
        {
          text: 'Check which devices are linked to my WhatsApp',
          risk: 0,
          why: 'Log out any device you do not recognise. That cuts off someone who joined by linking.',
        },
      ],
      takeaway:
        'An intruder can delete what they send, so your own phone looks normal. Believe your contacts over your screen.',
    },
    {
      habit: 'Acting under emotion',
      scenario:
        'Your cousin sends a voice note. It is her voice, and she is upset: she is stranded and needs money tonight, sent to a friend’s account because her phone is almost dead.',
      ask: 'What do you do?',
      options: [
        {
          text: 'Ask her to send another voice note explaining more',
          risk: 2,
          why: 'A voice can be cloned from a short recording, and a second clip is as easy to make as the first.',
        },
        {
          text: 'Call her usual number, and a relative if she does not answer',
          risk: 0,
          why: 'You used a route the sender does not control. If it is real, you have lost two minutes.',
        },
        {
          text: 'Send half now and the rest when I hear from her',
          risk: 3,
          why: 'It feels like a compromise, but half is still lost, and paying once shows that you will pay.',
        },
        {
          text: 'Ask for a photo of where she is',
          risk: 2,
          why: 'Photos can be generated, or taken from her account. It delays the decision without settling it.',
        },
      ],
      takeaway:
        'Hearing a voice is no longer proof. The account in someone else’s name and the reason not to call are the warning signs.',
    },
    {
      habit: 'Trusting a caller',
      scenario:
        'Your bank’s number calls. The caller knows your name, your card’s last four digits and a recent purchase, and says someone is emptying your account right now.',
      ask: 'What do you do?',
      options: [
        {
          text: 'Hang up and dial the number on my card',
          risk: 0,
          why: 'If the call was real, the bank will confirm it. If not, you ended the scam.',
        },
        {
          text: 'Ask for their name and employee number before going on',
          risk: 2,
          why: 'Anyone can invent these, and a confident answer makes you trust them more.',
        },
        {
          text: 'Share no codes, but follow their steps in my own banking app',
          risk: 3,
          why: 'Many victims move the money themselves, into an account they are told is safe. No code is needed.',
        },
        {
          text: 'Stay on the line, since the number matches the one on my card',
          risk: 3,
          why: 'The number shown on your screen can be faked.',
        },
      ],
      takeaway:
        'Knowing things about you is not proof of identity. That information is bought, leaked or stolen.',
    },
    {
      habit: 'Telling real from fake',
      scenario: 'You have a dentist appointment tomorrow.',
      message: {
        from: 'Text message',
        text: 'Reminder: your dental appointment is tomorrow at 10:30. Reply C to confirm.',
      },
      ask: 'What do you do?',
      options: [
        {
          text: 'Reply with my full name and date of birth so they find me',
          risk: 2,
          why: 'It only asked for a “C”. Giving more than you are asked for is a habit worth losing.',
        },
        {
          text: 'Reply C',
          risk: 0,
          why: 'Reasonable. It matches something you know, has no link, and asks for nothing of value.',
        },
        {
          text: 'Treat it as a scam and not go',
          risk: 1,
          why: 'No money lost, but you missed a real appointment. Good judgement means recognising genuine messages too.',
        },
        {
          text: 'Call the clinic on the number I already have',
          risk: 0,
          why: 'More than you need here, but always a safe choice.',
        },
      ],
      takeaway:
        'The aim is not to distrust everything. It is to notice when a message wants a link opened, a code, money or details.',
    },
  ],
  recovery: {
    title: 'If someone may already be in your WhatsApp',
    steps: [
      'Open WhatsApp, go to “Linked devices” in the settings, and log out every device you do not recognise.',
      'If you are locked out, register your number again in WhatsApp. The code is sent to your SIM, so you need your number to be active.',
      'Turn on two-step verification in WhatsApp’s account settings.',
      'Tell your contacts by phone or another app, so they do not send money or codes.',
      'If you typed in card details, call your bank using the number on your card.',
    ],
  },
  sources: [
    {
      title: 'Gen Digital: GhostPairing, the WhatsApp device-linking attack',
      url: 'https://www.gendigital.com/blog/insights/research/ghostpairing-whatsapp-attack',
    },
    {
      title: 'WhatsApp: How to recover a compromised account',
      url: 'https://faq.whatsapp.com/1131652977717250/',
    },
    {
      title: 'AARP: Fake USPS and UPS texts',
      url: 'https://www.aarp.org/money/scams-fraud/fake-usps-ups-smishing-texts/',
    },
  ],
  other: {
    href: '/tools/online-shopping-scam-quiz',
    label: 'Try the online shopping quiz',
  },
};
