'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newObject = {};

  for (const key in robot) {
    const storedValue = robot[key];

    if (storedValue in newObject) {
      return null;
    }

    newObject[storedValue] = key;
  }

  return newObject;
}

module.exports = inverseRobot;
