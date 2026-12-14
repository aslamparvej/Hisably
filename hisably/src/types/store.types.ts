export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface StorePayload {
  name: string;
  email: string;
  phone: string;
  address: Address;
  businessType: string;
  gst?: string;
  logo?: string;
}

export interface OwnerDetails {
  name: string;
  email: string;
  phone: string;
}

export type StoreData = {
  _id: string;
  name: string;
  ownerId: OwnerDetails;
  phone: string;
  email?: string;
  address: Address;
  gst?: string;
  businessType?: string;
  createdAt?: string;
  logo?: string;
};
