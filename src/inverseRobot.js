'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};
  const robotKeys = Object.keys(robot);

  for (let i = 0; i < robotKeys.length; i++) {
    const key = robotKeys[i];
    const value = robot[key];

    if (!inversedRobot[value]) {
      inversedRobot[value] = key;
    } else {
      return null;
    }
  }

  return inversedRobot;
}

module.exports = inverseRobot;
