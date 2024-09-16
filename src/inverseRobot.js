'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const correctObject = {};

  for (const key in robot) {
    if (robot[key] in correctObject) {
      return null;
    }

    correctObject[robot[key]] = key;
  }

  return correctObject;
}

module.exports = inverseRobot;
