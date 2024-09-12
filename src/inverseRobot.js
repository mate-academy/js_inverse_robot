'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotEntries = Object.entries(robot);
  const robotInverse = {};

  for (const [key, value] of robotEntries) {
    if (robotInverse.hasOwnProperty(value)) {
      return null;
    }
    robotInverse[value] = key;
  }

  return robotInverse;
}

module.exports = inverseRobot;
