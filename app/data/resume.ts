// Types (Interfaces)
export interface IExperience {
  id: string;
  role: string;
  organization: string;
  duration: string;
  description?: string;
}

export interface IEducation {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  gpa?: string;
}

export interface IPersonalInfo {
  name: string;
  email: string;
  phone: string;
  title: string;
  about: string;
}

// Data
export const personalInfo: IPersonalInfo = {
  name: "آرین عرب نوری",
  email: "ariannt.an@gmail.com",
  phone: "09128039280",
  title: "مهندس نرم‌افزار | متخصص داده و بلاک‌چین",
  about: "متخصص در زمینه توسعه پایگاه داده، هوش مصنوعی مولد (GenAI)، بلاک‌چین و قراردادهای هوشمند. دارای سابقه داوری مجلات معتبر ISI و دستیاری آموزشی/پژوهشی."
};

export const skills: string[] = [
  "SQL Server 2019 & Database Development",
  "Blockchain & Smart Contracts",
  "Generative AI & AI for Trading",
  "Cryptography",
  ".NET Framework",
  "Data Mining & Analysis"
];

export const experiences: IExperience[] = [
  {
    id: "1",
    role: "داور مجله علمی (Reviewer)",
    organization: "Journal of industrial information integration (ISI Q1)",
    duration: "1402",
  },
  {
    id: "2",
    role: "داور مجله علمی (Reviewer)",
    organization: "Peer-to-Peer Networking and Applications (ISI Q2)",
    duration: "1401",
  },
  {
    id: "3",
    role: "دستیار آموزشی / پژوهشی",
    organization: "دانشگاه",
    duration: "1400 - 1403",
  }
];

export const education: IEducation[] = [
  {
    id: "1",
    degree: "مهندسی نرم‌افزار / علوم داده",
    institution: "دانشگاه آزاد اسلامی",
    duration: "1396 - 1400",
    gpa: "18.5"
  }
];
