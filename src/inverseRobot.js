'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverseObject = {};

  for (const key in robot) {
    const storedValue = robot[key];

    if (storedValue in inverseObject) {
      return null;
    }

    inverseObject[storedValue] = key;
  }

  return inverseObject;
}

module.exports = inverseRobot;
