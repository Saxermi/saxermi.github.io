---
title: 'StudyTracker: Mein Lernworkflow in digitaler Form'
description: 'Warum ich meine eigene Lernsoftware entwickelt habe, wie sie mich durch die Prüfungsphase begleitet und welche Rolle KI bei ihrer Entwicklung spielt.'
pubDate: 2026-12-31
lang: de
category: Software
tags: [Studium, Open Source, AI]
---

Ich möchte im Studium nicht nur wissen, welche Aufgaben noch offen sind, sondern auch, wie viel Zeit ich tatsächlich in die einzelnen Fächer investiere. Gerade in der Prüfungsphase ist es für mich hilfreich, den Überblick zu behalten: Was habe ich schon repetiert? Wo habe ich noch Lücken? Und wie realistisch ist mein Lernplan?

Ich habe verschiedene Lösungen ausprobiert, war aber mit keiner wirklich zufrieden. Oft musste ich meinen Workflow an das Tool anpassen, anstatt umgekehrt. Daraus ist [StudyTracker](https://github.com/Saxermi/study_tracker) entstanden, eine kleine, frei verfügbare und lokal laufende Webanwendung, die ich für mein eigenes Studium entwickelt habe.

## Vom Papier zur Study Wall

In früheren Prüfungsphasen habe ich meine Aufgaben nach Fächern und Vorlesungswochen auf Papier organisiert. Ich konnte einzelne Aufgaben auswählen, sie auf einen Tageszettel schreiben und nach der Bearbeitung abhaken. Im Grunde wollte ich diesen bestehenden Prozess digitalisieren, ohne seine Einfachheit zu verlieren.

Die Study Wall bildet genau dieses Prinzip ab. Standardmässig sehe ich nur die Aufgabennummern, nicht die Titel. So kann ich mich nicht bereits bei der Auswahl davon beeinflussen lassen, ob mir ein Thema besonders liegt. Aufgaben können beliebig oft repetiert werden, ohne dass der ursprüngliche Bearbeitungsstand aus dem Semester verloren geht.

![Study Wall mit nummerierten Aufgaben, Vorlesungswochen und Tageszettel](/images/studytracker/study-wall.png)

*Die Study Wall und der digitale Tageszettel.*

## Planung und tatsächlicher Zeitaufwand

Ein weiterer wichtiger Aspekt ist für mich die Zeiterfassung. Ein erledigtes Kästchen sagt noch wenig darüber aus, ob ich für eine Aufgabe zwanzig Minuten oder vier Stunden gebraucht habe. StudyTracker erfasst deshalb die tatsächliche Fokuszeit getrennt von Pausen und ordnet sie den Fächern und Aufgaben zu. So kann ich meine Schätzungen mit der Realität vergleichen.

![Übersicht mit Fokustimer, Wochenziel und Lernzeitdiagrammen](/images/studytracker/overview.png)

*Die Übersicht zeigt laufende Lernzeit, Wochenziele und die Verteilung nach Fach.*

Für die Prüfungsphase gibt es einen separaten Kalender, in welchem ich Lernblöcke, freie Tage, Prüfungen, Deadlines und Meilensteine eintragen kann. Dabei geht es mir nicht darum, meinen ganzen Tag minutengenau zu verplanen. Ich möchte sehen, was ich wann vorhabe, und meine Planung bei Bedarf unkompliziert verändern können.

![Prüfungsphasen-Kalender mit farbigen Lernblöcken und Meilensteinen](/images/studytracker/exam-planner.png)

*Der Prüfungsphasenplaner lässt sich auch als PDF ausdrucken.*

![Auswertung der Lernzeit pro Fach und des Fortschritts bei Übungsaufgaben](/images/studytracker/time-insights.png)

*Die Auswertung zeigt den tatsächlichen Zeitaufwand und den Übungsfortschritt. Alle Screenshots verwenden fiktive Demodaten.*

## Ein etwas ungewöhnlicher Entwicklungsprozess

StudyTracker ist auch ein interessantes Experiment in der Softwareentwicklung mit KI. Einen sehr grossen Teil des Codes haben ChatGPT und Codex geschrieben. Meine Rolle lag primär darin, den Workflow und die Anforderungen zu definieren, die Anwendung im Alltag zu nutzen, Fehler zu finden und Bugfixes sowie Änderungen anzustossen. Ich habe vergleichsweise wenig Code selbst geschrieben.

Die Entwicklung ist keineswegs abgeschlossen. Fast täglich fallen mir im Einsatz Dinge auf, die nicht ganz so funktionieren, wie ich es gerne hätte, oder es entstehen Ideen für zusätzliche Funktionen. Diese fliessen fortlaufend in die Anwendung ein. Gerade während der Prüfungsphase zeigt sich sehr schnell, welche Features tatsächlich nützlich sind und welche lediglich auf dem Papier gut klingen.

StudyTracker speichert die Lerndaten lokal, benötigt kein Abonnement und setzt für den normalen Betrieb keine KI-Anbindung voraus. Das Projekt ist Open Source und kann auf GitHub ausprobiert, weiterentwickelt oder geforkt werden. Fehlerberichte und Verbesserungsvorschläge sind willkommen.

**[StudyTracker auf GitHub ansehen](https://github.com/Saxermi/study_tracker)**
