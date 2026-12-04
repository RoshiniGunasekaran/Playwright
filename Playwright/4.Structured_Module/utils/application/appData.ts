import { readJson } from '../common/dataReader';
import { Users, LoginData, OtpData } from '../../types/data.types';

// Every data file is read ONE time here. Tests and utilities import these constants,
// so no file path is written anywhere else.
export const users = readJson<Users>('users/users.json');
export const loginData = readJson<LoginData>('test-data/login-data.json');
export const otpData = readJson<OtpData>('test-data/otp-data.json');
