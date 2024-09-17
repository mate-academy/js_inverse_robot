'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // const keysRobot = Object.keys(robot);
  const newRobot = {};

  for (const key in robot) {
    if (robot[key] in newRobot) {
      return null;
    }
    newRobot[robot[key]] = key;
  }

  return newRobot;
}

module.exports = inverseRobot;
