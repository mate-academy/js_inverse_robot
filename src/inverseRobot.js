'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversedRobot = {};

  for (const i in robot) {
    reversedRobot[robot[i]] = i;
  }

  if (Object.values(robot).length === Object.values(reversedRobot).length) {
    return reversedRobot;
  }

  return null;
}

module.exports = inverseRobot;
