'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctedRobot = {};

  for (const item in robot) {
    if (correctedRobot.hasOwnProperty(robot[item])) {
      return null;
    }
    correctedRobot[robot[item]] = item;
  }

  return correctedRobot;
}

module.exports = inverseRobot;
