import { Redirect } from 'expo-router';

/**
 * The centre "+" tab button opens /log-meal directly, so this route is never shown.
 * It exists only so the tab bar has a slot for the button.
 */
export default function Add() {
  return <Redirect href="/log-meal" />;
}
