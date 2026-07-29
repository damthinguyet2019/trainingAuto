import { test, expect, Page } from '@playwright/test';

//BT3 Data deriven test dang nhap
  export type loginData = {
    username: string;
    password: string;
    expectedMessage: string;
  };  

  const testData: loginData[] = [
    { username: 'user01', password: '123456789', expectedMessage: 'Your username is invalid!' },
    { username: 'user02', password: 'abc', expectedMessage: 'Your username is invalid!' },
  ];
