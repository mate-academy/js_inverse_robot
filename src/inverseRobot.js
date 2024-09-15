'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const returnedObject = {};

  for (const key in robot) {
    if (returnedObject.hasOwnProperty(robot[key])) {
      return null;
    } else {
      returnedObject[robot[key]] = key;
    }
  }

  return returnedObject;
}

module.exports = inverseRobot;
