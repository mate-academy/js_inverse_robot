'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const resultObject = {};

  for (const key in robot) {
    if (resultObject.hasOwnProperty(robot[key])) {
      return null;
    }
    resultObject[robot[key]] = key;
  }

  return resultObject;
};

module.exports = inverseRobot;
