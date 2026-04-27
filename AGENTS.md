````md
# Agent


 Prompt — OJT Journey AVP Website

You are a **senior frontend engineer and creative web director**.

Create a **premium Audio Visual Presentation website** for our OJT journey.

---

# PROJECT GOAL

Build a polished, professional, cinematic website-based AVP that presents our OJT journey from **February 4 to April 29**.

### Target Duration:
**2 minutes and 30 seconds**

This should feel like a formal graduation-style presentation of our internship journey, not just a normal webpage.

---

# TECH STACK

- Next.js (preferred)
- React
- Tailwind CSS
- Framer Motion
- Lucide React
- Fully responsive
- Clean reusable components
- Easy-to-edit content using arrays/constants

---

# CONTEXT

## Company
**Microgenesis Business System**

## Department
**DISD — Digital Innovation and Software Development**

## Members
1. John Paul Mayordo  
2. Ian Sandoval  
3. Tristan Montillana  

## Duration
**February 4 to April 29**

---

# PROJECTS

## 1. MGEN Central Hub
A one-stop system where all systems of the company meet.

## 2. MGEN Central Hub Mobile App
The mobile version of MGEN Central Hub.

## 3. BTr HCM
An external Human Capital Management system built from scratch to replace a legacy SharePoint setup.

---

# TONE / STYLE

- Professional
- Elegant
- Polished
- Inspirational
- Modern
- Cinematic
- Memorable

---

# MAIN FEATURES

---

## 1. OPENING HERO SECTION

Display:

- Title: **Our OJT Journey**
- Subtitle: **Microgenesis Business System | DISD**
- Date: **February 4 – April 29**
- Cinematic intro animation
- Start Presentation button

### Include Logos:

- School logo
- Company logo
- Department logo (optional)

Use editable constants:

```js
const logos = {
  school: "/images/logos/school-logo.png",
  company: "/images/logos/company-logo.png",
  department: "/images/logos/disd-logo.png"
};
````

### Requirements

* Responsive logos
* Elegant placement
* Easy image replacement

---

## 2. BACKGROUND MUSIC

* Ambient music support
* Placeholder path:

```txt
/audio/background-music.mp3
```

* Play / Pause button
* Attempt autoplay only after clicking Start Presentation

---

## 3. VOICE OVER

* Voice over audio support
* Placeholder path:

```txt
/audio/voiceover.mp3
```

* Mute / Unmute control
* Include generated narration script in constants/comments
* I may replace with my own recording later

---

## 4. JOURNEY TIMELINE WITH STORIES

Timeline must be dynamic and editable.

Use:

```js
const journeyItems = [
  {
    date: "February 4",
    title: "Our First Day",
    description: "We entered the company with excitement and nervousness as we began our professional journey.",
    image: "/images/journey/day1.jpg"
  },
  {
    date: "March",
    title: "Working on Real Systems",
    description: "We started contributing to real company projects and learning industry workflows.",
    image: "/images/journey/march.jpg"
  }
];
```

### Requirements

* Add unlimited journey entries
* Auto-render all timeline items
* No hardcoded cards
* Each item supports:

  * date
  * title
  * short story
  * optional image
* Smooth animations
* Cinematic timeline design

### Suggested Journey Phases

* Starting our OJT
* Adjusting to workplace culture
* Understanding systems and workflows
* Working on projects
* Learning from mentors
* Improving technical skills
* Building confidence
* Finishing our journey

---

## 5. TEAM SECTION

Create elegant profile cards for:

* John Paul Mayordo
* Ian Sandoval
* Tristan Montillana

Each card supports:

* Photo placeholder
* Name
* Role placeholder
* Contribution placeholder

---

## 6. PROJECTS SECTION

Create premium animated project cards for:

### A. MGEN Central Hub

### B. MGEN Central Hub Mobile App

### C. BTr HCM

Each card includes:

* Project title
* Description
* Screenshot placeholder
* Contribution placeholder
* Tech stack placeholder
* Reveal animations

---

## 7. REFLECTION SECTION

Generate a mature reflection discussing:

* Growth during internship
* Real-world software development
* Teamwork
* Communication
* Discipline
* Problem solving
* Career readiness

Tone should be:

* Professional
* Emotional but controlled
* Inspirational

---

## 8. DYNAMIC PHOTO & SCREENSHOT GALLERY

Gallery must be fully dynamic.

Use:

```js
const galleryItems = [
  {
    type: "team",
    title: "Team Photo",
    src: "/images/gallery/team1.jpg",
    caption: "Our team during OJT"
  },
  {
    type: "project",
    title: "System Screenshot",
    src: "/images/gallery/project1.jpg",
    caption: "Dashboard preview"
  }
];
```

### Requirements

* Unlimited gallery items
* Auto-render from array
* No hardcoded cards

### Categories

* All
* Team Photos
* Project Screenshots
* Workplace Photos

### UI Features

* Responsive grid / masonry
* Hover animations
* Modal / Lightbox preview
* Smooth transitions
* Premium UI

---

## 9. CLOSING SECTION

Display thank-you message for:

* Microgenesis Business System
* DISD Department
* Supervisors / Mentors
* Team members
* School

Show logos again if elegant.

### Closing Quote

> “This was not just our OJT.
> This was the beginning of our professional journey.”

---

# DESIGN DIRECTION

* Premium modern UI
* Dark elegant theme OR clean corporate theme
* Glassmorphism cards if appropriate
* Cinematic transitions
* Large clean typography
* Lucide icons only
* No emojis
* Professional spacing
* Responsive desktop/mobile

---

# CODE REQUIREMENTS

* Reusable components
* Clean folder structure
* Easy-to-edit content
* Arrays/constants-driven data
* Production-quality code
* Smooth animations
* Performance-conscious

---

# GENERATE

1. Full working Next.js / React page
2. Reusable components
3. Voiceover narration script (~2:30)
4. Suggested folder structure
5. Notes where to replace:

* logos
* member photos
* project screenshots
* gallery photos
* timeline images
* background music
* voice over audio

---

# VOICEOVER SCRIPT CONTEXT

Generate narration based on:

* OJT lasted February 4 to April 29
* At Microgenesis Business System
* Under DISD
* Members:

  * John Paul Mayordo
  * Ian Sandoval
  * Tristan Montillana

## Projects

* MGEN Central Hub
* MGEN Central Hub Mobile App
* BTr HCM

## Focus On

* learning
* growth
* gratitude
* teamwork
* becoming professionals

```
```
