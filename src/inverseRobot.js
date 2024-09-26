'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newObj = {};

  for (const value in robot) {
    const key = robot[value];

    if (newObj.hasOwnProperty(key)) {
      return null;
    }
    newObj[key] = value;
  }

  return newObj;
}

module.exports = inverseRobot;
