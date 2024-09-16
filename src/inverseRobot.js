'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotEntries = Object.entries(robot);
  const reversedRobot = {};

  for (const entry of robotEntries) {
    if (reversedRobot.hasOwnProperty(entry[1])) {
      return null;
    }
    reversedRobot[entry[1]] = entry[0];
  }

  return reversedRobot;
}

module.exports = inverseRobot;
