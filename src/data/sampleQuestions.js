/**
 * Question Schema:
 * {
 *   id: string,
 *   examType: 'solicitor' | 'barrister',
 *   sectionId: string,
 *   chapterId: string,
 *   question: string,
 *   options: { a: string, b: string, c: string, d: string },
 *   correctAnswer: 'a' | 'b' | 'c' | 'd',
 *   explanation: string,
 *   reference: string,       // page/section reference in bar materials
 *   difficulty: 'easy' | 'medium' | 'hard',
 * }
 * 
 * These are placeholder questions for development.
 * Real questions will be generated from bar materials.
 */

export const sampleQuestions = [
  {
    id: 'q_sol_bl_001',
    examType: 'solicitor',
    sectionId: 'business-law',
    chapterId: 'bl-01',
    question: 'Under the Ontario Business Corporations Act, what is the minimum number of directors required for a non-offering corporation?',
    options: {
      a: 'One director',
      b: 'Two directors',
      c: 'Three directors',
      d: 'Five directors',
    },
    correctAnswer: 'a',
    explanation: 'Under the OBCA, a non-offering corporation is required to have a minimum of one director. An offering corporation requires a minimum of three directors, at least one-third of whom must not be officers or employees.',
    reference: 'Business Law, Ch. 1',
    difficulty: 'easy',
  },
  {
    id: 'q_sol_bl_002',
    examType: 'solicitor',
    sectionId: 'business-law',
    chapterId: 'bl-01',
    question: 'Which of the following is NOT a requirement for a valid shareholder agreement under Ontario law?',
    options: {
      a: 'It must be in writing',
      b: 'It must be signed by all shareholders',
      c: 'It must be filed with the government',
      d: 'It must restrict the powers of the directors',
    },
    correctAnswer: 'c',
    explanation: 'A unanimous shareholder agreement does not need to be filed with the government. It must be in writing, signed by all shareholders, and it restricts the powers of the directors to manage the business.',
    reference: 'Business Law, Ch. 1',
    difficulty: 'medium',
  },
  {
    id: 'q_sol_re_001',
    examType: 'solicitor',
    sectionId: 'real-estate',
    chapterId: 're-01',
    question: 'In Ontario, which system of land registration provides a government guarantee of title?',
    options: {
      a: 'Registry system',
      b: 'Land Titles system',
      c: 'Both systems equally',
      d: 'Neither system',
    },
    correctAnswer: 'b',
    explanation: 'The Land Titles system provides a government guarantee of title. The Registry system does not provide such a guarantee and relies on a chain of title search.',
    reference: 'Real Estate, Ch. 1',
    difficulty: 'easy',
  },
  {
    id: 'q_bar_cl_001',
    examType: 'barrister',
    sectionId: 'civil-litigation',
    chapterId: 'cl-01',
    question: 'Under the Rules of Civil Procedure, what is the general limitation period for commencing most civil actions in Ontario?',
    options: {
      a: 'One year',
      b: 'Two years',
      c: 'Three years',
      d: 'Six years',
    },
    correctAnswer: 'b',
    explanation: 'Under the Limitations Act, 2002, the basic limitation period for most civil claims in Ontario is two years from the date the claim was discovered.',
    reference: 'Civil Litigation, Ch. 1',
    difficulty: 'easy',
  },
  {
    id: 'q_bar_cr_001',
    examType: 'barrister',
    sectionId: 'criminal-law',
    chapterId: 'cr-01',
    question: 'Which of the following offences is an indictable offence that cannot be tried by a provincial court judge alone without the consent of the accused?',
    options: {
      a: 'Theft under $5,000',
      b: 'Murder',
      c: 'Assault causing bodily harm',
      d: 'Impaired driving',
    },
    correctAnswer: 'b',
    explanation: 'Murder is a section 469 offence under the Criminal Code and must be tried by a superior court judge with a jury, unless both the accused and the Attorney General consent to trial by judge alone.',
    reference: 'Criminal Law, Ch. 1',
    difficulty: 'medium',
  },
  {
    id: 'q_pr_001',
    examType: 'solicitor',
    sectionId: 'professional-responsibility',
    chapterId: 'pr-01',
    question: 'A lawyer discovers that their client intends to commit a future crime that will likely result in serious bodily harm. Under the Rules of Professional Conduct, the lawyer:',
    options: {
      a: 'Must report the client to the police immediately',
      b: 'May disclose confidential information to prevent the crime',
      c: 'Must maintain solicitor-client privilege under all circumstances',
      d: 'Must withdraw from representation but cannot disclose any information',
    },
    correctAnswer: 'b',
    explanation: 'Under the Rules of Professional Conduct, a lawyer may disclose confidential information when there is an imminent risk of death or serious bodily harm. This is a discretionary exception to the duty of confidentiality.',
    reference: 'Professional Responsibility, Ch. 3',
    difficulty: 'medium',
  },
];
