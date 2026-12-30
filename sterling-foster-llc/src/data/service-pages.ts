export type Image = { src: string; alt: string }

export type ServiceBlock =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'features'; items: { icon: string; title: string; text: string }[] }
  | { type: 'step'; image: Image; title: string; points: string[] }
  | { type: 'faq'; items: { question: string; answer: string }[] }
  | { type: 'focusAreas'; items: { title: string; points: string[] }[] }

export type ServicePage = {
  slug: string
  /** Short name, used in menus. */
  title: string
  /** Page headline and browser/search title. */
  heading: string
  description: string
  hero: {
    variant: 'audit' | 'documents' | 'machining' | 'quality'
    eyebrow: string
    text: string
  }
  image?: Image
  blocks: ServiceBlock[]
  /** Omitted for the single-column layout. */
  sidebar?: {
    resources: { icon: string; title: string; action: string }[]
    prompt: string
  }
  cta: { title: string; message: string }
}

/** Every slug here needs a matching entry in services.ts, and vice versa. */
export const servicePages: ServicePage[] = [
  {
    slug: 'internal-audits',
    title: 'Internal Audits',
    heading: 'ISO 9001 Internal Audit Services',
    description: 'Sterling Foster Consulting provides expert internal audit services for quality management systems, helping manufacturers identify gaps and drive continual improvement in regulated environments.',
    hero: {
      variant: 'audit',
      eyebrow: 'ISO 9001',
      text: 'Sterling Foster Consulting provides internal audits that evaluate conformity to ISO 9001:2015 and your Quality Management System requirements while also assessing how effectively your processes are being implemented. Audit scope can include procedures, work instructions, reports, training records, metrics, communications, and department-level process performance across your operation.'
    },
    image: {
      src: '/images/service/internal_aud.webp',
      alt: 'Internal audits service'
    },
    blocks: [
      {
        type: 'heading',
        text: 'Internal Audits'
      },
      {
        type: 'text',
        text: 'Sterling Foster Consulting provides Internal Audits and Gap Assessments to a variety of Quality System Standards. The objective of these audits is to ensure the QMS system meets the expectations of the ISO 9001 Standard. These audits are performed to:'
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Evaluate daily standard work practices in accordance with documented work instructions, procedures or best practices',
          'In preparation of ISO 9001:2015 Third-Party Audits',
          'Transition assistance to the ISO 9001:2026 Standard',
          'To improve the effectiveness of the Quality Management System (QMS)',
          'To identify and correct systemic issues affecting KPI metric performance.'
        ]
      },
      {
        type: 'heading',
        text: 'Quality Planning'
      },
      {
        type: 'text',
        text: 'Quality Planning includes the following services:'
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Assisting with APQP, PPAP, and Phase Gate Design and Development strategies',
          'Develop Process FMEAs, Control Plans, and Process Maps',
          'Measurement Systems Analysis, Gage R&R Studies, and Inspection plans',
          'Lean 5S, Value Stream Mapping, or Kanban System Kaizen Blitz facilitator',
          'Create Procedures, Work Instructions, Visual Aids, or Standard Work documents'
        ]
      },
      {
        type: 'heading',
        text: 'Corrective Actions'
      },
      {
        type: 'text',
        text: 'Effective corrective actions utilizing Quality Tools, such as 5-Why analysis, Ishikawa Fish Bone analysis, and/or process mapping charts are used to identify true root causes. When done well, they improve quality, prevent recurrence, and strengthen overall systems.'
      },
      {
        type: 'text',
        text: 'Corrective actions should be used for:'
      },
      {
        type: 'list',
        ordered: false,
        items: [
          'Preventing issues and problems from reappearing',
          'Improve quality and performance',
          'Reduce costs over time',
          'Encourage continuous improvement',
          'Strengthen compliance and risk management',
          'Build trust and credibility'
        ]
      },
      {
        type: 'heading',
        text: 'Quality Support'
      },
      {
        type: 'text',
        text: 'Quality Support is intended for organizations that need experienced help with ongoing quality responsibilities but do not always need full-time internal resources. Whether the team is managing customer requirements, future compliance opportunities, inspection demands, documentation challenges, open corrective actions, or production-related quality concerns, outside consulting support can help prevent important work from falling behind.'
      },
      {
        type: 'step',
        image: {
          src: '/images/service/plan.webp',
          alt: 'Audit planning'
        },
        title: 'Plan the Audit and Confirm Scope',
        points: [
          'Confirm ISO 9001:2015 and internal QMS audit criteria',
          'Review audit schedule, departments, and process coverage',
          'Prepare and issue audit check sheets',
          'Clarify records, procedures, work instructions, and metrics to review'
        ]
      },
      {
        type: 'step',
        image: {
          src: '/images/service/execute.webp',
          alt: 'Audit execution'
        },
        title: 'Execute, Report, and Follow Through',
        points: [
          'Document major findings, minor findings, and opportunities for improvement',
          'Generate corrective action requests for nonconformances',
          'Issue an audit report as a historical QMS record',
          'Support follow-up, verification, and management review inputs'
        ]
      },
      {
        type: 'heading',
        text: 'What Internal Audits Commonly Evaluate'
      },
      {
        type: 'text',
        text: 'Internal audits can be tailored to the needs of your organization, but they frequently examine how the QMS defines scope, how stakeholders and requirements are understood, how quality objectives are established and monitored, how changes are managed, how complaints and returns are handled, and how corrective actions are verified. They can also evaluate how management review addresses audit results, resource needs, risk and opportunity actions, and improvement opportunities.'
      },
      {
        type: 'heading',
        text: 'Popular Question'
      },
      {
        type: 'text',
        text: 'Below are common questions clients ask when planning internal audits or deciding how much support they need before an upcoming ISO or customer audit.'
      },
      {
        type: 'faq',
        items: [
          {
            question: 'What does an internal audit typically cover?',
            answer: 'Internal audits can cover ISO 9001:2015 requirements, internal QMS requirements, documented procedures, work instructions, records, training evidence, metrics, communications, and department-level process performance. The exact scope is defined before the audit begins.'
          },
          {
            question: 'What is the difference between a major and minor finding?',
            answer: 'A major finding reflects ineffective implementation or absence of one or more required process elements, or a condition that creates significant doubt that products or services will meet requirements. A minor finding is typically isolated, not systemic, and less likely to adversely affect the customer.'
          },
          {
            question: 'What happens when a nonconformance is found?',
            answer: 'When a nonconformance is found, the organization should control and correct it, evaluate the need for action to eliminate the cause, determine whether similar issues exist elsewhere, implement needed actions, and review the effectiveness of those corrective actions. Documented information should be retained as evidence.'
          },
          {
            question: 'Can internal audits help with management review?',
            answer: 'Yes. Audit results are a key management review input. They help leadership evaluate QMS performance, process effectiveness, nonconformities, corrective actions, resource adequacy, actions on risks and opportunities, and opportunities for improvement.'
          },
          {
            question: 'Is this useful before a certification or customer audit?',
            answer: 'Absolutely. A strong internal audit helps identify gaps early, improve readiness, strengthen corrective action before the outside audit occurs, and provide leadership with a clearer picture of where the system is effective and where follow-up is needed.'
          }
        ]
      }
    ],
    sidebar: {
      resources: [
        {
          icon: '/images/service/icon/01.svg',
          title: 'Audit Scope Checklist',
          action: 'Request Copy'
        },
        {
          icon: '/images/service/icon/02.svg',
          title: 'Consultation Details',
          action: 'Request Info'
        }
      ],
      prompt: 'Need Help Preparing for an Internal Audit?'
    },
    cta: {
      title: 'Need Internal Audit Support Before Your Next Audit?',
      message: 'Request consultation - internal audits page'
    }
  },
  {
    slug: 'documentation',
    title: 'Documentation',
    heading: 'QMS Documentation Consulting',
    description: 'Quality Documentation services from Sterling Foster Consulting. Strengthen your documentation systems, improve record management, and enhance compliance documentation for regulated manufacturing environments.',
    hero: {
      variant: 'documents',
      eyebrow: 'ISO 9001',
      text: 'Sterling Foster Consulting helps organizations strengthen their Quality Management System by improving documentation, process effectiveness, quality objectives, management review inputs, corrective action follow-through, and overall system performance. The goal is not just compliance, but a QMS that is practical, measurable, and capable of supporting better operational results.'
    },
    blocks: [
      {
        type: 'heading',
        text: 'Build a Quality Management System That Works in Practice'
      },
      {
        type: 'text',
        text: 'A Quality Management System should help the organization operate with clarity, consistency, and accountability. When procedures are weak, objectives are not measurable, process performance is unclear, or management review lacks useful inputs, the system can become difficult to maintain and even harder to improve. Sterling works with clients to strengthen the QMS so it supports real operational control rather than just satisfying a checklist.'
      },
      {
        type: 'text',
        text: 'Documentation support can include reviewing documented scope, interested parties, process controls, documentation objectives, work instructions, management review inputs and outputs, communication methods, complaint handling, corrective action records, and improvement opportunities. The result is a stronger system that is easier to audit, easier to manage, and more useful to leadership.'
      },
      {
        type: 'features',
        items: [
          {
            icon: '/images/service/05.svg',
            title: 'Documentation & Process Clarity',
            text: 'Strengthen procedures, work instructions, records, and documented information so expectations are clear and consistently applied.'
          },
          {
            icon: '/images/service/06.svg',
            title: 'Quality Objectives & Metrics',
            text: 'Improve how objectives are defined, monitored, and communicated so leadership can measure system performance more effectively.'
          },
          {
            icon: '/images/service/07.svg',
            title: 'Management Review Inputs',
            text: 'Organize useful inputs such as audit results, customer feedback, nonconformities, resources, and improvement opportunities.'
          },
          {
            icon: '/images/service/08.svg',
            title: 'Continual Improvement Focus',
            text: 'Align the QMS with actions that reduce repeat issues, improve process effectiveness, and support better customer results.'
          }
        ]
      },
      {
        type: 'text',
        text: 'Sterling brings over 30 years of Quality leadership experience in the aerospace, automotive, medical device and consumer products markets. His experience spans across assembly environments, manufacturing, and warehousing areas. He offers practical knowledge of best practices, requirements identified in compliance standards, and customer flow-down specifications. His AS 9100, ISO 13485, IATF 16949, and ISO 9000 QMS certification experience includes many products and services.'
      },
      {
        type: 'heading',
        text: 'How Documentation Support Typically Works'
      },
      {
        type: 'text',
        text: 'Improving the QMS begins with identifying where the system is weak, inconsistent, or not producing the intended results. From there, the focus shifts to improving structure, documentation, metrics, management review, and accountability so the QMS becomes easier to maintain and more valuable to the organization.'
      },
      {
        type: 'text',
        text: 'Sterling typically supports Documentation through a structured approach that helps organizations move from gap awareness to system improvement:'
      },
      {
        type: 'step',
        image: {
          src: '/images/service/reviewS.webp',
          alt: 'QMS review'
        },
        title: 'Review the Current System and Identify Gaps',
        points: [
          'Assess QMS scope, processes, and documented information',
          'Review quality objectives, metrics, and performance data',
          'Evaluate management review structure and inputs',
          'Identify weak controls, missing records, and process gaps'
        ]
      },
      {
        type: 'step',
        image: {
          src: '/images/service/improve.webp',
          alt: 'QMS implementation'
        },
        title: 'Implement Improvements and Strengthen Follow-Through',
        points: [
          'Improve procedures, work instructions, and supporting records',
          'Clarify responsibilities, communications, and review methods',
          'Strengthen corrective action, complaint handling, and follow-up',
          'Support measurable continual improvement across the system'
        ]
      },
      {
        type: 'heading',
        text: 'Frequently Asked Questions'
      },
      {
        type: 'faq',
        items: [
          {
            question: 'What does Documentation usually involve?',
            answer: 'Documentation often includes strengthening documented information, clarifying process controls, improving work instructions, making documentation objectives measurable, organizing management review inputs, improving corrective action follow-up, and identifying opportunities for continual improvement.'
          },
          {
            question: 'Can Documentation help before an audit?',
            answer: 'Yes. Improving the QMS before an audit can help close documentation gaps, improve process consistency, strengthen corrective action records, clarify responsibilities, and make management review and audit evidence easier to support during certification or customer audits.'
          },
          {
            question: 'How do documentation objectives fit into Documentation?',
            answer: 'Quality objectives should be relevant, measurable, monitored, communicated, and updated as needed. Improving how objectives are set and reviewed helps leadership better understand system performance and where improvement efforts should be focused.'
          },
          {
            question: 'What role does management review play?',
            answer: 'Management review is critical because it helps leadership evaluate audit results, customer satisfaction, process performance, nonconformities, corrective actions, resource needs, risk and opportunity actions, and improvement opportunities. A stronger management review process leads to better QMS oversight.'
          },
          {
            question: 'Is Documentation only about compliance?',
            answer: 'No. Compliance matters, but effective Documentation also supports operational discipline, process effectiveness, customer satisfaction, better decision-making, and reduced quality cost. The strongest systems are both compliant and useful in day-to-day operations.'
          }
        ]
      },
      {
        type: 'heading',
        text: 'Common Documentation Focus Areas'
      },
      {
        type: 'focusAreas',
        items: [
          {
            title: 'Documentation Control',
            points: [
              'Procedures and work instructions',
              'Forms, records, and revision control',
              'Clear ownership and usage expectations'
            ]
          },
          {
            title: 'Performance & Review',
            points: [
              'Quality objectives and KPIs',
              'Management review inputs and outputs',
              'Process effectiveness and decision support'
            ]
          },
          {
            title: 'Improvement & Follow-Up',
            points: [
              'Corrective action and nonconformity response',
              'Complaint handling and feedback review',
              'Continual improvement priorities'
            ]
          }
        ]
      }
    ],
    cta: {
      title: 'Need Help Strengthening Your Quality Management System?',
      message: 'Request consultation - documentation page'
    }
  },
  {
    slug: 'corrective-action',
    title: 'Corrective Action',
    heading: 'Corrective Action & Root Cause Consulting',
    description: 'Expert corrective action support from Sterling Foster Consulting. Strengthen your CAPA process, address root causes, and prevent recurrence in quality management systems.',
    hero: {
      variant: 'machining',
      eyebrow: 'ISO 9001',
      text: 'Sterling Foster Consulting helps organizations respond effectively when nonconformities occur, including issues arising from complaints, returns, audit findings, and process failures. Corrective action support is built around disciplined root cause investigation, containment, action planning, verification, and documented evidence that the issue has been effectively addressed and is less likely to recur.'
    },
    image: {
      src: '/images/service/correctAction2.webp',
      alt: 'Corrective action service'
    },
    blocks: [
      {
        type: 'heading',
        text: 'Corrective Action That Addresses the Real Cause'
      },
      {
        type: 'text',
        text: 'Corrective action should do more than close a form. It should help the organization understand what happened, why it happened, whether similar issues could exist elsewhere, and whether the actions taken are actually effective. Sterling’s approach is grounded in ISO 9001:2015 requirements and practical manufacturing experience, helping clients move beyond superficial fixes toward systemic improvement.'
      },
      {
        type: 'text',
        text: 'Corrective action support can include review of complaints and returns, assessment of how nonconformities are processed, evaluation of root cause methods, verification of containment and correction, and confirmation that long-term corrective actions are appropriate to the effects of the nonconformity. Where needed, Sterling helps organizations strengthen procedures, documentation, follow-up, and verification audit practices.'
      },
      {
        type: 'features',
        items: [
          {
            icon: '/images/service/05.svg',
            title: 'Disciplined Root Cause Investigation',
            text: 'Review and analyze the nonconformity, determine actual causes, and identify whether similar issues exist or could occur elsewhere.'
          },
          {
            icon: '/images/service/06.svg',
            title: 'Containment & Correction',
            text: 'Ensure immediate actions are taken to control and correct the issue while dealing with the consequences in a timely manner.'
          },
          {
            icon: '/images/service/07.svg',
            title: 'Effectiveness Review',
            text: 'Evaluate whether corrective actions actually resolved the issue and delivered the desired result rather than simply documenting activity.'
          },
          {
            icon: '/images/service/08.svg',
            title: 'Documented Evidence',
            text: 'Retain clear records of the nonconformity, actions taken, and the results of corrective action to support audits and management review.'
          }
        ]
      },
      {
        type: 'text',
        text: 'Sterling’s quality audits and improvement initiatives have helped reduce inspection time, improve customer satisfaction, and reduce quality costs. That same practical mindset is applied to corrective action support for CNC machining, screw machining, electro-mechanical, aerospace, automotive, medical device, and other production environments where recurring issues can quickly drive cost of poor quality.'
      },
      {
        type: 'heading',
        text: 'How the Corrective Action Process Works'
      },
      {
        type: 'text',
        text: 'A strong corrective action process starts with accurate understanding of the problem and ends with evidence that the action taken was effective. The process should support both compliance and continual improvement by helping the organization reduce recurrence, improve process performance, and strengthen the Quality Management System.'
      },
      {
        type: 'text',
        text: 'Sterling supports a clear, disciplined corrective action flow that can be used after complaints, returns, audit findings, process failures, or internal nonconformities:'
      },
      {
        type: 'step',
        image: {
          src: '/images/service/ac.webp',
          alt: 'Containment and analysis'
        },
        title: 'Contain the Issue and Analyze the Cause',
        points: [
          'Control and correct the nonconformity',
          'Review complaints, returns, RMAs, or audit findings',
          'Determine the true cause or causes of the issue',
          'Identify whether similar nonconformities exist or could occur elsewhere'
        ]
      },
      {
        type: 'step',
        image: {
          src: '/images/service/implement2.webp',
          alt: 'Implementation and verification'
        },
        title: 'Implement, Verify, and Improve',
        points: [
          'Define and implement long-term corrective actions',
          'Verify objective evidence of root cause investigation',
          'Review the effectiveness of the corrective action taken',
          'Update risks, opportunities, and QMS controls when needed'
        ]
      },
      {
        type: 'heading',
        text: 'What Corrective Action Support Commonly Includes'
      },
      {
        type: 'text',
        text: 'Corrective action work frequently includes complaint and return handling, supplier-related issues, recurring production problems, root cause documentation, containment review, verification audits, and management review follow-up. It may also include evaluating whether procedures define how complaints, RMAs, and nonconformities are handled, and whether the organization’s response is timely, disciplined, and supported by objective evidence.'
      },
      {
        type: 'heading',
        text: 'Popular Question'
      },
      {
        type: 'text',
        text: 'Below are common questions organizations ask when trying to strengthen their corrective action process and reduce repeat issues.'
      },
      {
        type: 'faq',
        items: [
          {
            question: 'What triggers a corrective action?',
            answer: 'Corrective action may be triggered by complaints, returns, audit nonconformities, process failures, supplier issues, recurring internal problems, or other events where the organization needs to eliminate the cause of a nonconformity so it does not recur or occur elsewhere.'
          },
          {
            question: 'What does ISO 9001 expect in corrective action?',
            answer: 'ISO 9001 expects the organization to react to the nonconformity, control and correct it, deal with the consequences, evaluate the need for action to eliminate the cause, determine whether similar issues exist, implement needed actions, review effectiveness, and retain documented information on the nature of the nonconformity and the results of corrective action.'
          },
          {
            question: 'What makes root cause investigation effective?',
            answer: 'Effective root cause investigation uses objective evidence, looks past symptoms, and determines why the issue occurred in the first place. It should also consider whether similar problems are present elsewhere in the system and whether the proposed action is proportional to the effects of the nonconformity.'
          },
          {
            question: 'Should corrective actions be verified?',
            answer: 'Yes. Corrective action should be reviewed for effectiveness. In many cases, this means verifying objective evidence after implementation and, where appropriate, performing a verification audit or follow-up review to confirm the issue has actually been resolved.'
          },
          {
            question: 'Can corrective action improve overall QMS performance?',
            answer: 'Absolutely. Strong corrective action helps reduce undesired effects, improve system effectiveness, support continual improvement, and provide useful inputs for management review. It also helps reduce repeat issues that consume time, create customer dissatisfaction, and increase quality costs.'
          }
        ]
      }
    ],
    sidebar: {
      resources: [
        {
          icon: '/images/service/icon/01.svg',
          title: 'Corrective Action Review',
          action: 'Request Copy'
        },
        {
          icon: '/images/service/icon/02.svg',
          title: 'Consultation Details',
          action: 'Request Info'
        }
      ],
      prompt: 'Need Help Strengthening Your Corrective Action Process?'
    },
    cta: {
      title: 'Need Help with Root Cause, Containment, or Corrective Action Effectiveness?',
      message: 'Request consultation - corrective action page'
    }
  },
  {
    slug: 'quality',
    title: 'Quality',
    heading: 'ISO 9001 Audit Readiness Consulting',
    description: 'Quality Management services from Sterling Foster Consulting. Strengthen your quality management systems, enhance compliance, and drive operational excellence in regulated manufacturing environments.',
    hero: {
      variant: 'quality',
      eyebrow: 'ISO 9001',
      text: 'Sterling Foster Consulting helps organizations strengthen their Quality Management Systems with focused gap reviews, documentation checks, system planning, and action follow-up. Quality Management support is designed to help your team build robust systems with clearer evidence, better organized records, and stronger confidence in the effectiveness of the Quality Management System.'
    },
    image: {
      src: '/images/service/11.webp',
      alt: 'Quality Management service'
    },
    blocks: [
      {
        type: 'heading',
        text: 'Build Strong Quality Management Systems'
      },
      {
        type: 'text',
        text: 'Quality Management is about more than organizing binders the week before the audit. It means understanding the system scope and criteria, confirming that required documented information is available, checking that process owners can explain how the system works, and making sure recent audit results, corrective actions, performance metrics, and management review records are aligned with the current state of the business.'
      },
      {
        type: 'text',
        text: 'Sterling helps organizations prepare by reviewing the system against ISO 9001:2015 requirements and internal QMS requirements, identifying missing or weak evidence, and prioritizing the actions that matter most before the audit takes place. This can include support for procedures, work instructions, reports, training records, metrics, communications, and department-level readiness across the facility.'
      },
      {
        type: 'features',
        items: [
          {
            icon: '/images/service/05.svg',
            title: 'Focused Gap Review',
            text: 'Review your current QMS against ISO requirements, prior findings, and expected audit scope to identify the highest-priority gaps.'
          },
          {
            icon: '/images/service/06.svg',
            title: 'Documentation Checks',
            text: 'Confirm that procedures, work instructions, records, training evidence, metrics, and communication records are available and current.'
          },
          {
            icon: '/images/service/07.svg',
            title: 'Corrective Action Follow-Up',
            text: 'Review open findings, prior nonconformities, and corrective actions to make sure they are supported by objective evidence before the audit.'
          },
          {
            icon: '/images/service/08.svg',
            title: 'Management Review Readiness',
            text: 'Confirm that leadership review inputs and outputs are organized and aligned with audit expectations, resources, risks, and improvement needs.'
          }
        ]
      },
      {
        type: 'text',
        text: 'Sterling brings over 30 years of Quality Management experience as an ISO 9001:2015 Lead Auditor and IATF 16949:2016 Lead Auditor, with leadership experience across aerospace, automotive, medical device, manufacturing, and warehouse environments. His audit-readiness support is especially valuable for CNC machining, screw machining, electro-mechanical, and other production-driven organizations that need practical preparation rather than generic audit advice.'
      },
      {
        type: 'heading',
        text: 'How Quality Management Support Works'
      },
      {
        type: 'text',
        text: 'The objective is to build robust systems by identifying issues early, clarifying evidence expectations, and helping process owners understand how the system should be presented. Quality Management support is structured to strengthen both compliance and confidence.'
      },
      {
        type: 'text',
        text: 'Sterling typically helps organizations prepare through two practical stages:'
      },
      {
        type: 'step',
        image: {
          src: '/images/service/review2.webp',
          alt: 'Audit review and preparation'
        },
        title: 'Review Scope, Records, and Risk Areas',
        points: [
          'Confirm audit scope and criteria',
          'Review procedures, work instructions, and training records',
          'Check metrics, reports, communications, and audit evidence',
          'Prioritize weak areas and unresolved findings'
        ]
      },
      {
        type: 'step',
        image: {
          src: '/images/service/13.webp',
          alt: 'Action planning and follow-up'
        },
        title: 'Close Gaps and Prepare the Team',
        points: [
          'Address documentation and record gaps',
          'Review corrective action status and effectiveness',
          'Organize management review inputs and outputs',
          'Prepare process owners for audit questions and evidence requests'
        ]
      },
      {
        type: 'heading',
        text: 'Popular Question'
      },
      {
        type: 'text',
        text: 'These are some of the most common questions organizations ask when preparing for an upcoming ISO, customer, or internal audit.'
      },
      {
        type: 'faq',
        items: [
          {
            question: 'What does Quality Management usually include?',
            answer: 'Quality Management usually includes a focused review of scope and criteria, documentation checks, record availability, prior findings, corrective action status, management review evidence, and preparation of the departments or process owners most likely to be sampled during the audit.'
          },
          {
            question: 'How is this different from an internal audit?',
            answer: 'An internal audit is a formal audit activity with defined scope, criteria, findings, and reporting. Quality Management is a system-building effort designed to identify likely gaps, strengthen evidence, and improve confidence before the internal, customer, or third-party audit happens.'
          },
          {
            question: 'What records are usually reviewed?',
            answer: 'Common records include procedures, work instructions, reports, training records, metrics, communications, internal audit results, corrective action records, and management review evidence. The exact list depends on the audit scope and the processes likely to be sampled.'
          },
          {
            question: 'Can Quality Management help with customer audits too?',
            answer: 'Yes. Quality Management is useful for internal audits, second-party customer audits, and third-party registrar audits. It helps the organization understand what evidence will likely be requested and where weaknesses should be addressed before the audit begins.'
          },
          {
            question: 'What if we already had findings in a prior audit?',
            answer: 'Prior findings should be reviewed carefully. Audit readiness support can help verify that corrective actions were implemented, supported by objective evidence, and ready to be discussed if the auditor samples those areas again.'
          }
        ]
      }
    ],
    sidebar: {
      resources: [
        {
          icon: '/images/service/icon/01.svg',
          title: 'Readiness Review',
          action: 'Request Info'
        },
        {
          icon: '/images/service/icon/02.svg',
          title: 'Consultation Details',
          action: 'Request Info'
        }
      ],
      prompt: 'Need Help Getting Ready for an Upcoming Audit?'
    },
    cta: {
      title: 'Need Help Preparing for Your Next ISO or Customer Audit?',
      message: 'Request consultation - quality page'
    }
  },
  {
    slug: 'quality-support',
    title: 'Quality Support',
    heading: 'Manufacturing Quality Support Services',
    description: 'Manufacturing quality support from Sterling Foster Consulting. On-site and remote quality consulting to help manufacturers maintain compliance and drive operational excellence.',
    hero: {
      variant: 'quality',
      eyebrow: 'QUALITY',
      text: 'Sterling Foster Consulting provides IATF/ISO/AS 9001 Quality consulting services, to include PPAP, NPI, Quality Planning assistance, effective KPI tracking, 8-D Corrective Actions, Document Control, and day-to-day Quality Control, Assurance, and metrology requirements. These services provide your Team practical support and knowledge transfer when required.'
    },
    image: {
      src: '/images/service/qualityS.webp',
      alt: 'Quality support service'
    },
    blocks: [
      {
        type: 'heading',
        text: 'Practical Quality Support That Helps Teams Keep Moving'
      },
      {
        type: 'text',
        text: 'Quality Support is intended for organizations that need experienced help with ongoing quality responsibilities but do not always need full-time internal resource for every challenge. Whether the team is managing customer issues, inspection demands, documentation updates, open corrective actions, or production-related quality concerns, outside support can help prevent important work from falling behind.'
      },
      {
        type: 'text',
        text: 'Sterling Foster Consulting works alongside engaged employees to provide practical, low-cost solutions and/or technical assistance that aligns with your Quality needs. This includes performance of Internal Audits, corrective actions, and quality planning tasks. Quality support also includes temporary workload relief, capital project implementations, Kaizen/Lean Six-sigma projects, and other needs that help improve execution, consistency, and growth.'
      },
      {
        type: 'features',
        items: [
          {
            icon: '/images/service/05.svg',
            title: 'Documentation Support',
            text: 'Assistance with the Quality Manual, Procedures, Work Instructions, and/or Standard Work Documents. Creation and Revisions to ISO documents, QMS Document Control systems, and/or documentation libraries.'
          },
          {
            icon: '/images/service/06.svg',
            title: 'Inspection and Metrology Support',
            text: 'Help with inspection-related activities, Quality Planning activities, NPI, pFMEAs, PPAP, Control Plans, and Inspection Plans. Implement auditing, or CMMs on the floor, to reduce costs and improve QC flow.'
          },
          {
            icon: '/images/service/07.svg',
            title: 'Complaint Handling / KPIs',
            text: 'Implementation of effective Corrective Actions (8D) working with Process Owners, hourly employees, and Leadership. Implement monitoring of KPIs for QMS processes, summarizing performance in effective management reviews.'
          },
          {
            icon: '/images/service/08.svg',
            title: 'Extra Team Capacity',
            text: 'Flexible support when internal quality resources are stretched, transitioning, or working through high demand periods and special projects. Rapid response to Inspection or sorting operational needs.'
          }
        ]
      },
      {
        type: 'text',
        text: 'Sterling brings over 30 years of Quality Management experience as an ISO 9001:2015 Lead Auditor and IATF 16949:2016 Lead Auditor, with leadership experience across aerospace, automotive, medical device, manufacturing, warehouse, CNC machining, screw machining, and Electro-Mechanical Assembly environments. This makes Quality Support especially valuable for organizations that need practical help grounded in real manufacturing operations.'
      },
      {
        type: 'heading',
        text: 'How Quality Support Works'
      },
      {
        type: 'text',
        text: 'The goal is to give your organization practical quality support where it is needed most, without adding unnecessary complexity. Support can be focused on daily quality activities, open action items, documentation improvement, inspection needs, or broader quality system tasks.'
      },
      {
        type: 'text',
        text: 'Sterling typically supports organizations through two practical stages:'
      },
      {
        type: 'step',
        image: {
          src: '/images/service/review1.webp',
          alt: 'Review current needs and priorities'
        },
        title: 'Review Current Needs and Priority Gaps',
        points: [
          'Identify immediate quality support needs and workload pressures',
          'Review open issues, documentation gaps, and process concerns',
          'Clarify responsibilities, priorities, and expected deliverables',
          'Focus support where it will create the most operational value'
        ]
      },
      {
        type: 'step',
        image: {
          src: '/images/service/support1.webp',
          alt: 'Provide practical support and follow-up'
        },
        title: 'Provide Practical Support and Follow-Through',
        points: [
          'Assist with documentation, review, and quality coordination',
          'Support issue tracking, follow-up, and corrective actions',
          'Help maintain momentum on inspection and system-related tasks',
          'Strengthen consistency and reduce risk across daily operations'
        ]
      },
      {
        type: 'heading',
        text: 'Popular Question'
      },
      {
        type: 'text',
        text: 'These are some of the most common questions organizations ask about ongoing quality support.'
      },
      {
        type: 'faq',
        items: [
          {
            question: 'What does Quality Support usually include?',
            answer: 'Quality Support can include documentation updates, inspection support, issue follow-up, corrective action coordination, review of quality records, process-related quality tasks, and additional help for internal teams that need more bandwidth.'
          },
          {
            question: 'Is this useful if we already have a quality manager?',
            answer: 'Yes. Many organizations use outside quality support to supplement existing internal resources, help with special projects, manage workload spikes, or provide temporary support for open items that need dedicated attention.'
          },
          {
            question: 'Can this support help with customer or production issues?',
            answer: 'Yes. Quality Support can help organizations respond more effectively to customer concerns, production-related quality issues, documentation needs, and follow-up tasks that affect quality performance and confidence.'
          },
          {
            question: 'Is Quality Support only for audit-related work?',
            answer: 'No. It can include audit follow-up, but it is also useful for everyday quality responsibilities such as documentation, inspections, problem resolution, process review, and strengthening overall system execution.'
          },
          {
            question: 'What types of companies benefit most from this service?',
            answer: 'Manufacturers, regulated businesses, and production-driven organizations often benefit the most, especially when they need practical support for open issues, system tasks, inspection needs, staffing transitions, or day-to-day quality demands.'
          }
        ]
      }
    ],
    sidebar: {
      resources: [
        {
          icon: '/images/service/icon/01.svg',
          title: 'Quality Support Overview',
          action: 'Request Info'
        },
        {
          icon: '/images/service/icon/02.svg',
          title: 'Consultation Details',
          action: 'Request Info'
        }
      ],
      prompt: 'Need Additional Quality Support for Your Team?'
    },
    cta: {
      title: 'Need flexible support for documentation, inspections, or open quality issues?',
      message: 'Request consultation quality-support'
    }
  }
]

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug)
}
