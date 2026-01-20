import axios from "axios";
import { API_ENDPOINT } from "../helpers/constants";

type Credentials = {
  email: string;
  password: string;
};

type AuthResponse = {
  token: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
};

const FAKE_JWT_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9";

export async function login(credentials: Credentials): Promise<AuthResponse> {
  const isPasswordValid =
    credentials.password.length >= 8 &&
    /[A-Z]/.test(credentials.password) &&
    /[0-9]/.test(credentials.password) &&
    /[^A-Za-z0-9]/.test(credentials.password);

  if (!isPasswordValid) {
    throw new Error("Password does not meet the minimum requirements.");
  }

  await axios.get(`${API_ENDPOINT}posts?_limit=1`);

  return {
    token: FAKE_JWT_TOKEN,
    user: {
      id: 1,
      email: credentials.email.toLowerCase(),
      name: "Draftline User",
    },
  };
}

export async function register(credentials: Credentials): Promise<AuthResponse> {
  await axios.post(`${API_ENDPOINT}posts`, {
    title: "Draftline registration",
    body: `Registering ${credentials.email}`,
  });

  return login(credentials);
}

export const authService = {
  login,
  register,
};

