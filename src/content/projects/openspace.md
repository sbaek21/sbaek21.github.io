---
title: "OpenSpace"
description: "A map of how busy campus buildings are at UIUC."
dateLabel: "2023 · Student team"
order: 9
repoURL: "https://github.com/sbaek21/openspace"
---

**React, Mapbox, Flask, REST API**

At busy times, it is hard to find a free seat on campus. OpenSpace helps UIUC students decide where to study or work out by estimating how full each building is and showing it on a map.

![Building view with its current occupancy and the report form](/images/openspace.jpg)

## How it works

- **Data:** occupancy comes from Campus Recreation, university libraries, and reports from students.
- **Map:** buildings are colored by how full they are, and selecting one opens its details.
- **Reports:** students rate a building from empty to packed, and the app shows the average of the last 15 minutes.

![Campus map with two buildings colored by occupancy](/images/openspace-map.jpg)

## My contributions

I worked on the React frontend, focusing on the panel where students view and report occupancy.

- **Report slider:** built the slider for rating how full a building is, with custom styling.
- **Occupancy indicator:** added the circular progress bar that shows the current level.
- **Building search:** added the dropdown for choosing a building.
