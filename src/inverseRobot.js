'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const trueRobot = {};

  for (const key in robot) {
    trueRobot[robot[key]] = key;
  }

  if (Object.keys(robot).length === Object.keys(trueRobot).length) {
    return trueRobot;
  }

  return null;
}

module.exports = inverseRobot;
