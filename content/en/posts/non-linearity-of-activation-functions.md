---
date: 2026-03-23
title: Non Linearity of Activation Functions
draft: true
---
Idea: Inspired by my own frustration to understand non-linearity of activation functions, especially ReLU. ReLU looks linear (it is linear for x > 0), but it can actually approximate any non-linear functions (say, $y = x^2$). I want to make some visualization in which the user can set how much they want to approximate some non-linear function using ReLU, adding layers/neurons to increase accuracy of the approximation.