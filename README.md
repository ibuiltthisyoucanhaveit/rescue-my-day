# Rescue My Day

[Open the free planner](https://ibuiltthisyoucanhaveit.github.io/rescue-my-day/)

**I Built This. You Can Have It.** • Gift 01 • v1.0.0

Lost half an hour? Enter your remaining tasks, how long they take and what has to happen today. See which deadlines still work and what you can move. No sign-in, installation or payment.

For offline use, select **Save an offline copy** on the site and open the saved file with a web browser. If you downloaded the source ZIP, extract it and open **index.html**. A file preview may just show code.

## Try it

1. The fictional example has 90 minutes, two must-dos, 45 minutes of paperwork and a five-minute gap. Both must-dos fit and leave 15 minutes.
2. Tap +30 min. The call and the pickup now compete. The planner keeps the shorter call. Change the call to Flexible if the pickup matters more.
3. Start fresh to plan your own day. Include travel, set deadlines and allow breaks. Mark completed tasks Done, then select Start now to update the clock. Copy or print before reloading. Undo restores recent edits within the same session.

## Limits and privacy

The scheduler fits up to 30 whole tasks into one day. All tasks are available at the start. It prioritizes the number of must-dos, then flexible tasks, then earlier completion. It cannot understand importance beyond your settings. It has no fixed appointments, calendar access, maps, notifications or automatic time updates. Check the plan yourself.

Tasks and undo history stay in page memory. Reload resets the list. The web host serves the page. The planner does not send task entries to the host or save them to disk. Browsers, clipboard managers and print destinations may retain copies. The optional text prompt is separate. If you paste it into a chat service, that provider's terms and possible charges apply. Keep identifying details out. There is no embedded AI model.

## Source, checks and reuse

Built by Shane De Jesus with AI assistance. The interface, artwork and scheduling logic are in index.html. No external libraries, API keys, build steps or subscriptions are needed.

Run `node --test schedule.test.cjs` from this folder with Node 24. Nine tests include 200 generated examples compared with exhaustive scheduling. The interface was checked in Chromium at 360, 412 and 1280 pixels. Physical phone testing is pending. No ongoing support is promised.

Licensed under [MIT](LICENSE). You can use, change, share and sell copies. Keep the copyright and license notices with copies or substantial portions. If you make a useful improvement, please share what changed.
