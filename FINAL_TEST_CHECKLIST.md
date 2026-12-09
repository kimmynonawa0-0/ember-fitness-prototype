# Daily Rep — Manual Test Checklist

Use this checklist before the final demo. Run it in Expo Go on a phone when possible, and repeat the navigation and persistence checks on web if that build is part of the presentation.

## 1. Start the app

- [ ] `npm install` completes without errors.
- [ ] `npx expo start` opens the project and the QR code loads in Expo Go.
- [ ] The app shows the Today screen without a red error screen.
- [ ] The bottom bar shows the dumbbell, clock, and magnifier icons with the Today, History, and Explore labels.
- [ ] The active tab is orange and the other tabs are gray.

## 2. Today screen

- [ ] With an empty history, the stat cards show `0` exercises and `0` total reps.
- [ ] Saving an empty exercise name shows the validation message.
- [ ] Saving an empty repetition count shows the validation message.
- [ ] Saving `0`, a negative number, or a decimal repetition count shows the validation message.
- [ ] Saving an exercise with a valid name and positive whole number adds the record.
- [ ] The form clears after a successful save.
- [ ] The stat cards update immediately after saving.
- [ ] The success message is visible and then clears after leaving and returning to the tab.
- [ ] A name with a hyphen, apostrophe, or ampersand (for example, `Push-ups` or `Farmer's Walk`) is accepted.
- [ ] A name longer than 60 characters is rejected or limited by the input.

## 3. Explore screen

- [ ] The loading indicator appears while the exercise guide is being fetched.
- [ ] The guide loads and the Refresh button is available.
- [ ] Searching by exercise name filters the list.
- [ ] Searching by category or target muscle filters the list.
- [ ] The search field does not auto-capitalize or autocorrect typed text.
- [ ] The Clear action appears when the search is not empty and resets the filter.
- [ ] A search with no matches shows the empty-result message.
- [ ] Tapping **Log this exercise** opens the Today tab with the exercise name prefilled.
- [ ] The prefilled name is not overwritten when the user returns to Explore and comes back.
- [ ] Leaving Explore while the guide is loading does not produce an error when the tab is opened again.
- [ ] With the device offline, the screen shows the error panel and a **Try Again** action; local workout tracking still works.

## 4. History screen

- [ ] Saved records appear newest first.
- [ ] The All filter shows every saved record.
- [ ] The Today filter shows only records created today.
- [ ] The saved-exercise and total-rep summary matches the list.
- [ ] Tapping **Edit** opens the edit modal with the current name and reps.
- [ ] An invalid edit shows the validation message and does not change the record.
- [ ] A valid edit updates the card and shows the success notice.
- [ ] Tapping **Delete** opens the confirmation modal instead of deleting immediately.
- [ ] Cancelling the delete confirmation keeps the record.
- [ ] Confirming the delete removes the record and shows the success notice.
- [ ] The edit notice and delete notice clear after leaving and returning to the tab.

## 5. Keyboard and small-screen checks

- [ ] On the Today form, the keyboard does not cover the Save Exercise button.
- [ ] In the History edit modal, focusing the exercise and repetition fields keeps Save and Cancel reachable.
- [ ] The modal can be dismissed with the Android back button or the Cancel action.
- [ ] The tab bar hides while the keyboard is open and returns afterward.

## 6. Persistence

- [ ] Add a record, close the app completely, and reopen it; the record is still present.
- [ ] Edit a record, reload the app, and confirm the edit persisted.
- [ ] Delete a record, reload the app, and confirm it stays deleted.
- [ ] On web, refreshing the page keeps the saved records.
- [ ] The app does not write an empty list over existing data during startup.

## 7. Accessibility

- [ ] VoiceOver or TalkBack reads the tab labels correctly.
- [ ] Saving a workout announces the success message.
- [ ] A validation failure announces the error message.
- [ ] Editing a workout announces the update.
- [ ] Deleting a workout announces the deletion.
- [ ] Choosing an exercise in Explore announces the prefilled selection on Today.
- [ ] Buttons have readable labels and the destructive action is clearly identified.

## 8. Save-error and storage-error paths

- [ ] If a save warning appears, it includes a **Try Again** action.
- [ ] Tapping **Try Again** clears the warning after the save succeeds.
- [ ] If the storage-error screen is reachable, **Clear Saved Data** asks for confirmation first.
- [ ] Cancelling the clear confirmation leaves the data and the error screen unchanged.
- [ ] Confirming the clear removes the saved data and returns the app to an empty state.

## 9. Final checks

- [ ] Switch between all three tabs several times; no stale success or error message remains.
- [ ] No red screen, unhandled promise rejection, or repeated console warning appears.
- [ ] The app still works after a full reload.
- [ ] The README demo steps match the current tab names and icons.
- [ ] The final presentation shows Today, History, Explore, persistence, and at least one validation/error state.

## Known limitations to mention

- Workout history is stored only on the current device. There is no account, backend, or cloud synchronization.
- The Explore guide requires an internet connection; the app keeps local workout tracking available when the request fails.
- The guide data comes from the wger REST API and is not the source of workout history.
