export interface UserAddress {
  street: string;
  city: string;
}

export interface UserCompany {
  name: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: UserAddress;
  company: UserCompany;
}

export interface Profile {
  name: string;
  email: string;
  password: string;
}

export interface DashboardContextType {
  theme: string;
  setTheme: React.Dispatch<React.SetStateAction<string>>;
  profile: Profile;
  setProfile: React.Dispatch<React.SetStateAction<Profile>>;
  updateProfile: (data: Profile) => void;
}
