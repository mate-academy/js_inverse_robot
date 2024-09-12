'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const robotFixed = {};

  for (const key in robot) {
    const newKey = robot[key];
    const newProperty = key;

    if (robot[newProperty] in robotFixed) {
      return null;
    }

    robotFixed[newKey] = newProperty;
  }

  return robotFixed;
}

module.exports = inverseRobot;
