package com.aryanmouli.sleeptide;

/** Gives one gentle general wellness wind down tip for tonight. */
public interface AiCoach {
  CoachDtos.CoachResponse coach(CoachDtos.CoachRequest request) throws Exception;
}
