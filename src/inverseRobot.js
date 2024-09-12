'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newObject = {};

  for (const keys in robot) {
    if (newObject.hasOwnProperty(robot[keys])) {
      return null;
    }

    newObject[robot[keys]] = keys;
  }

  return newObject;
}

module.exports = inverseRobot;
