import { User } from '../types';

const organizations = ['Lendsqr', 'Irorun', 'Lendstar', 'Paystack', 'Flutterwave'];
const firstNames = ['Grace', 'Tosin', 'Debby', 'Adedeji', 'Emeka', 'Chioma', 'Funmi', 'Yemi', 'Tunde', 'Bola'];
const lastNames = ['Effiom', 'Dokunmu', 'Ogana', 'Smith', 'Johnson', 'Williams', 'Brown', 'Davis', 'Miller', 'Wilson'];
const statuses: User['status'][] = ['Active', 'Inactive', 'Pending', 'Blacklisted'];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(): string {
  const year = 2020;
  const month = Math.floor(Math.random() * 12) + 1;
  const day = Math.floor(Math.random() * 28) + 1;
  const hours = Math.floor(Math.random() * 12) + 8;
  const mins = '00';
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${monthNames[month - 1]} ${day}, ${year} ${hours}:${mins} ${ampm}`;
}

export const mockUsers: User[] = Array.from({ length: 100 }, (_, i) => {
  const firstName = randomItem(firstNames);
  const lastName = randomItem(lastNames);
  const org = randomItem(organizations);
  const status = statuses[i % statuses.length];
  return {
    id: `user-${i + 1}`,
    organization: org,
    username: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}@${org.toLowerCase()}.com`,
    phoneNumber: `080${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
    dateJoined: randomDate(),
    status,
    tier: Math.floor(Math.random() * 3) + 1,
    accountBalance: `₦${(Math.random() * 500000).toFixed(2)}`,
    bankAccount: `${String(Math.floor(Math.random() * 9000000000) + 1000000000)}/Providus Bank`,
    personalInfo: {
      fullName: `${firstName} ${lastName}`,
      phoneNumber: `070${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
      emailAddress: `${firstName.toLowerCase()}@gmail.com`,
      bvn: `070${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
      gender: Math.random() > 0.5 ? 'Female' : 'Male',
      maritalStatus: randomItem(['Single', 'Married', 'Divorced']),
      children: randomItem(['None', '1', '2', '3+']),
      typeOfResidence: randomItem(["Parent's Apartment", 'Own Apartment', 'Rented Apartment']),
    },
    education: {
      levelOfEducation: randomItem(['B.Sc', 'M.Sc', 'HND', 'OND', 'Ph.D']),
      employmentStatus: randomItem(['Employed', 'Self-Employed', 'Unemployed']),
      sectorOfEmployment: randomItem(['FinTech', 'Education', 'Healthcare', 'Technology', 'Finance']),
      durationOfEmployment: randomItem(['1 year', '2 years', '3 years', '5+ years']),
      officeEmail: `${firstName.toLowerCase()}@${org.toLowerCase()}.com`,
      monthlyIncome: '₦200,000.00- ₦400,000.00',
      loanRepayment: String(Math.floor(Math.random() * 50000) + 10000),
    },
    socials: {
      twitter: `@${firstName.toLowerCase()}_${lastName.toLowerCase()}`,
      facebook: `${firstName} ${lastName}`,
      instagram: `@${firstName.toLowerCase()}_${lastName.toLowerCase()}`,
    },
    guarantors: [
      {
        fullName: `${randomItem(firstNames)} ${randomItem(lastNames)}`,
        phoneNumber: `070${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
        emailAddress: `guarantor@gmail.com`,
        relationship: randomItem(['Sister', 'Brother', 'Friend', 'Colleague']),
      },
      {
        fullName: `${randomItem(firstNames)} ${randomItem(lastNames)}`,
        phoneNumber: `070${String(Math.floor(Math.random() * 90000000) + 10000000)}`,
        emailAddress: `guarantor2@gmail.com`,
        relationship: randomItem(['Sister', 'Brother', 'Friend', 'Colleague']),
      },
    ],
  };
});
