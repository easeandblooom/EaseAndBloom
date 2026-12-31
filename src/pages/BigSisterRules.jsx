import Section from "../components/site/Section";

const RULES = [
  [
    "Before you start",
    [
      "We check who you are and speak to the two people you named. You don't talk to any girl until our team says you can start.",
      "Every girl needs her parent's or guardian's written permission before she joins.",
      "You finish our short safety training first.",
    ],
  ],
  [
    "Where and when you talk",
    [
      "Only talk in the place our team gives you. Our team can see those conversations, and the girl and her parent or guardian know that.",
      "Don't swap phone numbers or social media, and never move to a private chat, even if she asks.",
      "Only talk at the times our team has agreed with you, and never during school lessons.",
      "Everything happens online. Never meet her in person or visit her home or school on your own.",
    ],
  ],
  [
    "What you never do",
    [
      "Never talk to her in a sexual or romantic way, and never send or ask for photos or videos of her.",
      "Never ask her to keep a secret from her family or from us.",
      "Never give her money or gifts, or take them from her.",
      "Never shout at her, shame her or pressure her about her body, faith, family or choices.",
    ],
  ],
  [
    "When she asks about her health",
    [
      "Share simple, true information. If you don't know, say so and ask our team.",
      "Don't tell her what illness she has, and don't suggest medicine. Encourage her to see a nurse or doctor with an adult she trusts.",
    ],
  ],
  [
    "If she tells you something worrying",
    [
      "This means anything that makes you think she's being hurt, might hurt herself or isn't safe.",
      "Stay calm, listen and thank her for telling you. Don't press her for details.",
      "Never promise to keep it secret. Tell her you need to share it with someone whose job is to help keep her safe.",
      "Tell our team straight away, and always on the same day.",
      "If she's in danger right now, call the emergency number where she is (112 in Nigeria) first, then tell our team.",
      "Write down what she said in her own words and send it only to our team. Don't contact the person she's afraid of, or look into it yourself.",
    ],
  ],
  [
    "Keep her details private",
    [
      "Don't share her name, photo, school or story with anyone outside our team, even without her name.",
      "Don't take screenshots or keep your own copies of your conversations.",
    ],
  ],
  [
    "If something goes wrong",
    [
      "If you break a rule by mistake, tell us the same day.",
      "If another Big Sister or anyone on our team worries you, tell someone else on our team. You won't be in trouble for speaking up honestly.",
      "If we're worried about a girl's safety, we pause your conversations while we look into it. If a rule is broken, we may end your role, and we report serious harm to the authorities.",
    ],
  ],
];

export default function BigSisterRules() {
  return (
    <Section look="soft" className="top">
      <div className="form-page">
        <p className="eyebrow">BE A BIG SISTER</p>
        <h1 className="t-lg">Our rules for keeping girls safe</h1>
        <p className="bp">
          The girls in this programme are 13 to 18. These rules protect them, and they protect you too. Every Big Sister
          agrees to all of them.
        </p>
        <div className="pt">
          {RULES.map(([title, rules]) => (
            <section key={title}>
              <h2 className="t-item">{title}</h2>
              <ul className="rules">
                {rules.map((rule) => (
                  <li key={rule}>{rule}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Section>
  );
}
