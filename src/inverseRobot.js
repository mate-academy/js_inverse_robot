'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const key in robot) {
    if (robot[key] in newRobot) {
      return null;
    } else {
      const value = key;
      const property = robot[key];

      newRobot[property] = value;
    }
  }

  return newRobot;
}

module.exports = inverseRobot;
